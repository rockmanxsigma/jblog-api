import express from 'express';
import { upload, uploadImage, deleteImage, serveImage } from '../controllers/uploadController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Route pour uploader une image (protégée)
router.post('/image', authenticateToken, upload.single('image'), uploadImage);

// Route pour servir une image (publique avec CORS)
router.get('/image/:filename', serveImage);

// Route OPTIONS pour le preflight CORS
router.options('/image/:filename', (req, res) => {
  res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL || 'http://localhost:4200');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.status(200).end();
});

// Route pour supprimer une image (protégée)
router.delete('/image/:filename', authenticateToken, deleteImage);

export default router;
