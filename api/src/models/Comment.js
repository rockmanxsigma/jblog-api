import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Le contenu du commentaire est requis'],
    trim: true,
    maxlength: [1000, 'Le commentaire ne peut pas dépasser 1000 caractères']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'L\'auteur du commentaire est requis']
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: [true, 'Le post associé est requis']
  },
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null
  },
  replies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isApproved: {
    type: Boolean,
    default: true
  },
  isEdited: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index pour améliorer les performances des requêtes
commentSchema.index({ post: 1, createdAt: -1 });
commentSchema.index({ author: 1, createdAt: -1 });
commentSchema.index({ parentComment: 1 });

// Index pour la protection anti-spam (auteur + date)
commentSchema.index({ author: 1, createdAt: -1 });

// Méthode virtuelle pour compter les likes
commentSchema.virtual('likesCount').get(function() {
  return this.likes.length;
});

// Méthode virtuelle pour compter les réponses
commentSchema.virtual('repliesCount').get(function() {
  return this.replies.length;
});

// Méthodes pour gérer les likes
commentSchema.methods.isLikedBy = function(userId) {
  return this.likes.includes(userId);
};

commentSchema.methods.addLike = function(userId) {
  if (!this.isLikedBy(userId)) {
    this.likes.push(userId);
    return true;
  }
  return false;
};

commentSchema.methods.removeLike = function(userId) {
  const index = this.likes.indexOf(userId);
  if (index > -1) {
    this.likes.splice(index, 1);
    return true;
  }
  return false;
};

commentSchema.methods.toggleLike = function(userId) {
  if (this.isLikedBy(userId)) {
    return this.removeLike(userId);
  } else {
    return this.addLike(userId);
  }
};

// S'assurer que les champs virtuels sont inclus dans la sérialisation JSON
commentSchema.set('toJSON', { virtuals: true });
commentSchema.set('toObject', { virtuals: true });

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
