import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true,
    minlength: [1, 'Le commentaire ne peut pas être vide'],
    maxlength: [1000, 'Le commentaire ne peut pas dépasser 1000 caractères']
  },
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null // Pour les réponses aux commentaires
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'spam'],
    default: 'pending'
  },
  moderationInfo: {
    moderatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    moderatedAt: { type: Date },
    reason: { type: String },
    action: { type: String, enum: ['approved', 'rejected', 'spam'] }
  },
  likes: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  dislikes: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  spamScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  isEdited: {
    type: Boolean,
    default: false
  },
  editHistory: [{
    content: { type: String },
    editedAt: { type: Date, default: Date.now },
    reason: { type: String }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index pour optimiser les requêtes
commentSchema.index({ post: 1, status: 1, createdAt: -1 });
commentSchema.index({ author: 1, createdAt: -1 });
commentSchema.index({ parentComment: 1 });
commentSchema.index({ status: 1, spamScore: -1 });

// Méthodes d'instance
commentSchema.methods.isLikedBy = function(userId) {
  return this.likes.some(like => like.user.toString() === userId.toString());
};

commentSchema.methods.isDislikedBy = function(userId) {
  return this.dislikes.some(dislike => dislike.user.toString() === userId.toString());
};

commentSchema.methods.addLike = function(userId) {
  if (!this.isLikedBy(userId)) {
    this.likes.push({ user: userId });
    this.save();
  }
  return this;
};

commentSchema.methods.removeLike = function(userId) {
  this.likes = this.likes.filter(like => like.user.toString() !== userId.toString());
  this.save();
  return this;
};

commentSchema.methods.addDislike = function(userId) {
  if (!this.isDislikedBy(userId)) {
    this.dislikes.push({ user: userId });
    this.save();
  }
  return this;
};

commentSchema.methods.removeDislike = function(userId) {
  this.dislikes = this.dislikes.filter(dislike => dislike.user.toString() !== userId.toString());
  this.save();
  return this;
};

commentSchema.methods.toggleLike = function(userId) {
  if (this.isLikedBy(userId)) {
    this.removeLike(userId);
  } else {
    this.addLike(userId);
    // Retirer le dislike si présent
    this.removeDislike(userId);
  }
  return this;
};

commentSchema.methods.toggleDislike = function(userId) {
  if (this.isDislikedBy(userId)) {
    this.removeDislike(userId);
  } else {
    this.addDislike(userId);
    // Retirer le like si présent
    this.removeLike(userId);
  }
  return this;
};

commentSchema.methods.approve = function(moderatorId, reason = '') {
  this.status = 'approved';
  this.moderationInfo = {
    moderatedBy: moderatorId,
    moderatedAt: new Date(),
    reason,
    action: 'approved'
  };
  return this.save();
};

commentSchema.methods.reject = function(moderatorId, reason = '') {
  this.status = 'rejected';
  this.moderationInfo = {
    moderatedBy: moderatorId,
    moderatedAt: new Date(),
    reason,
    action: 'rejected'
  };
  return this.save();
};

commentSchema.methods.markAsSpam = function(moderatorId, reason = '') {
  this.status = 'spam';
  this.moderationInfo = {
    moderatedBy: moderatorId,
    moderatedAt: new Date(),
    reason,
    action: 'spam'
  };
  return this.save();
};

commentSchema.methods.edit = function(newContent, reason = '') {
  if (this.content !== newContent) {
    this.editHistory.push({
      content: this.content,
      reason
    });
    this.content = newContent;
    this.isEdited = true;
    this.updatedAt = new Date();
  }
  return this;
};

commentSchema.methods.calculateSpamScore = function() {
  let score = 0;
  
  // Facteurs de spam
  if (this.content.length < 10) score += 10;
  if (this.content.includes('http://') || this.content.includes('https://')) score += 20;
  if (this.content.includes('buy') || this.content.includes('cheap') || this.content.includes('$$$')) score += 15;
  if (this.content.includes('!') && (this.content.match(/!/g) || []).length > 3) score += 10;
  if (this.content.includes('?') && (this.content.match(/\?/g) || []).length > 3) score += 10;
  
  // Score basé sur l'historique de l'utilisateur
  // (à implémenter dans le contrôleur)
  
  this.spamScore = Math.min(100, score);
  return this.spamScore;
};

// Méthodes statiques
commentSchema.statics.findByPost = function(postId, options = {}) {
  const query = { post: postId, status: 'approved' };
  
  if (options.includeReplies) {
    return this.find(query).populate('author', 'username profile.firstName profile.lastName profile.avatar');
  }
  
  return this.find({ ...query, parentComment: null })
    .populate('author', 'username profile.firstName profile.lastName profile.avatar')
    .populate({
      path: 'replies',
      match: { status: 'approved' },
      populate: { path: 'author', select: 'username profile.firstName profile.lastName profile.avatar' }
    });
};

commentSchema.statics.findPendingModeration = function() {
  return this.find({ status: 'pending' })
    .populate('author', 'username profile.firstName profile.lastName')
    .populate('post', 'title slug')
    .sort({ createdAt: 1 });
};

commentSchema.statics.findSpamComments = function() {
  return this.find({ status: 'spam' })
    .populate('author', 'username profile.firstName profile.lastName')
    .populate('post', 'title slug')
    .sort({ spamScore: -1, createdAt: -1 });
};

commentSchema.statics.findByAuthor = function(authorId, options = {}) {
  const query = { author: authorId };
  
  if (options.status) {
    query.status = options.status;
  }
  
  return this.find(query)
    .populate('post', 'title slug')
    .sort({ createdAt: -1 });
};

// Middleware pre-save
commentSchema.pre('save', function(next) {
  if (this.isModified('content')) {
    this.calculateSpamScore();
  }
  
  this.updatedAt = new Date();
  next();
});

// Méthode pour obtenir un objet public
commentSchema.methods.toPublicObject = function() {
  const commentObject = this.toObject();
  
  // Masquer les informations sensibles
  delete commentObject.moderationInfo;
  delete commentObject.spamScore;
  delete commentObject.editHistory;
  
  return commentObject;
};

// Méthode pour obtenir un objet de modération
commentSchema.methods.toModerationObject = function() {
  const commentObject = this.toObject();
  
  // Inclure toutes les informations pour la modération
  return commentObject;
};

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
