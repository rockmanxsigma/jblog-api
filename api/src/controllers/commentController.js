import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import User from '../models/User.js';

// Créer un nouveau commentaire
const createComment = async (req, res) => {
  try {
    const { postId, content, parentCommentId } = req.body;
    const userId = req.user._id;

    // Vérifier que le post existe
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    // Vérifier que l'utilisateur n'est pas banni
    if (req.user.isBanned) {
      return res.status(403).json({
        success: false,
        message: 'Votre compte a été banni'
      });
    }

    // Créer le commentaire
    const commentData = {
      post: postId,
      author: userId,
      content: content.trim()
    };

    if (parentCommentId) {
      // Vérifier que le commentaire parent existe
      const parentComment = await Comment.findById(parentCommentId);
      if (!parentComment) {
        return res.status(404).json({
          success: false,
          message: 'Commentaire parent non trouvé'
        });
      }
      commentData.parentComment = parentCommentId;
    }

    const comment = new Comment(commentData);
    await comment.save();

    // Mettre à jour les statistiques de l'utilisateur
    await User.findByIdAndUpdate(userId, {
      $inc: { 'stats.commentsCount': 1 },
      $set: { 'stats.lastActivity': new Date() }
    });

    // Mettre à jour les statistiques du post
    await Post.findByIdAndUpdate(postId, {
      $inc: { commentsCount: 1 }
    });

    // Retourner le commentaire avec les informations de l'auteur
    const populatedComment = await Comment.findById(comment._id)
      .populate('author', 'username profile.firstName profile.lastName profile.avatar');

    res.status(201).json({
      success: true,
      message: 'Commentaire créé avec succès',
      data: populatedComment
    });

  } catch (error) {
    console.error('Erreur lors de la création du commentaire:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Obtenir les commentaires d'un post
const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { page = 1, limit = 20, sort = 'newest' } = req.query;

    // Vérifier que le post existe
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Article non trouvé'
      });
    }

    // Construire la requête
    const query = { post: postId, status: 'approved' };
    const sortOptions = {};

    switch (sort) {
      case 'oldest':
        sortOptions.createdAt = 1;
        break;
      case 'mostLiked':
        sortOptions['likes.length'] = -1;
        break;
      case 'mostDisliked':
        sortOptions['dislikes.length'] = -1;
        break;
      default:
        sortOptions.createdAt = -1; // newest
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const comments = await Comment.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('author', 'username profile.firstName profile.lastName profile.avatar')
      .populate({
        path: 'replies',
        match: { status: 'approved' },
        populate: { path: 'author', select: 'username profile.firstName profile.lastName profile.avatar' }
      });

    const total = await Comment.countDocuments(query);

    res.json({
      success: true,
      data: comments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalComments: total,
        hasNext: skip + comments.length < total,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des commentaires:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Modérer un commentaire (approuver/rejeter/marquer comme spam)
const moderateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { action, reason } = req.body;
    const moderatorId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    let result;
    switch (action) {
      case 'approve':
        result = await comment.approve(moderatorId, reason);
        break;
      case 'reject':
        result = await comment.reject(moderatorId, reason);
        break;
      case 'spam':
        result = await comment.markAsSpam(moderatorId, reason);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Action de modération invalide'
        });
    }

    // Mettre à jour les statistiques du post si nécessaire
    if (action === 'approve') {
      await Post.findByIdAndUpdate(comment.post, {
        $inc: { commentsCount: 1 }
      });
    } else if (comment.status === 'approved' && action !== 'approve') {
      await Post.findByIdAndUpdate(comment.post, {
        $inc: { commentsCount: -1 }
      });
    }

    res.json({
      success: true,
      message: `Commentaire ${action === 'approve' ? 'approuvé' : action === 'reject' ? 'rejeté' : 'marqué comme spam'}`,
      data: result
    });

  } catch (error) {
    console.error('Erreur lors de la modération du commentaire:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Supprimer un commentaire
const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    // Vérifier les permissions
    const canDelete = req.user.role === 'admin' || 
                     req.user.role === 'moderator' || 
                     (req.user.role === 'editor' && comment.author.toString() === userId.toString()) ||
                     comment.author.toString() === userId.toString();

    if (!canDelete) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'avez pas la permission de supprimer ce commentaire'
      });
    }

    // Mettre à jour les statistiques
    if (comment.status === 'approved') {
      await Post.findByIdAndUpdate(comment.post, {
        $inc: { commentsCount: -1 }
      });
    }

    await User.findByIdAndUpdate(comment.author, {
      $inc: { 'stats.commentsCount': -1 }
    });

    await Comment.findByIdAndDelete(commentId);

    res.json({
      success: true,
      message: 'Commentaire supprimé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la suppression du commentaire:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Modifier un commentaire
const editComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { content, reason } = req.body;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    // Vérifier que l'utilisateur peut modifier ce commentaire
    if (comment.author.toString() !== userId.toString() && 
        !['admin', 'moderator'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Vous n\'avez pas la permission de modifier ce commentaire'
      });
    }

    // Vérifier que le commentaire n'est pas modéré
    if (comment.status !== 'approved' && comment.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Ce commentaire ne peut pas être modifié'
      });
    }

    await comment.edit(content, reason);

    res.json({
      success: true,
      message: 'Commentaire modifié avec succès',
      data: comment
    });

  } catch (error) {
    console.error('Erreur lors de la modification du commentaire:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Liker/unliker un commentaire
const toggleCommentLike = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Commentaire non trouvé'
      });
    }

    if (comment.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Ce commentaire n\'est pas visible'
      });
    }

    await comment.toggleLike(userId);

    // Mettre à jour les statistiques de l'utilisateur
    const isLiked = comment.isLikedBy(userId);
    await User.findByIdAndUpdate(userId, {
      $inc: { 'stats.likesGiven': isLiked ? 1 : -1 }
    });

    await User.findByIdAndUpdate(comment.author, {
      $inc: { 'stats.likesReceived': isLiked ? 1 : -1 }
    });

    res.json({
      success: true,
      message: isLiked ? 'Commentaire liké' : 'Like retiré',
      data: {
        likesCount: comment.likes.length,
        dislikesCount: comment.dislikes.length,
        isLiked: isLiked,
        isDisliked: comment.isDislikedBy(userId)
      }
    });

  } catch (error) {
    console.error('Erreur lors du like du commentaire:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Obtenir les commentaires en attente de modération
const getPendingComments = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const comments = await Comment.findPendingModeration()
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      data: comments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalComments: total,
        hasNext: skip + comments.length < total,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des commentaires en attente:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

// Obtenir les commentaires marqués comme spam
const getSpamComments = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const comments = await Comment.findSpamComments()
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments({ status: 'spam' });

    res.json({
      success: true,
      data: comments,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalComments: total,
        hasNext: skip + comments.length < total,
        hasPrev: parseInt(page) > 1
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des commentaires spam:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur interne du serveur'
    });
  }
};

export {
  createComment,
  getCommentsByPost,
  moderateComment,
  deleteComment,
  editComment,
  toggleCommentLike,
  getPendingComments,
  getSpamComments
};
