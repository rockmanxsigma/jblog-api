import express from 'express';
import {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  getPostsByTag,
  toggleLike
} from '../controllers/postController.js';
import { 
  authenticateToken, 
  requirePublishPermission, 
  requireModeratePermission,
  requireAdmin 
} from '../middleware/auth.js';

const router = express.Router();

// Routes publiques
router.get('/posts', getAllPosts);
router.get('/posts/slug/:slug', getPostBySlug);
router.get('/posts/tag/:tag', getPostsByTag);

// Routes protégées - Publication
router.post('/posts', authenticateToken, requirePublishPermission, createPost);
router.put('/posts/:id', authenticateToken, requirePublishPermission, updatePost);

// Routes protégées - Suppression (admin et modérateur)
router.delete('/posts/:id', authenticateToken, requireModeratePermission, deletePost);

// Route protégée - Like (utilisateurs authentifiés)
router.post('/posts/:postId/like', authenticateToken, toggleLike);

export default router;

