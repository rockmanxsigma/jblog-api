// Serveur de test simple
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Route de test
app.get('/test', (req, res) => {
  res.json({ message: 'API de test fonctionne !', timestamp: new Date().toISOString() });
});

// Route posts simulée
app.get('/posts', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        _id: '1',
        title: 'Post de test',
        content: 'Contenu de test',
        slug: 'post-de-test'
      }
    ],
    pagination: {
      page: 1,
      limit: 10,
      total: 1
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur de test démarré sur http://localhost:${PORT}`);
  console.log(`📝 Testez avec: http://localhost:${PORT}/test`);
  console.log(`📝 Posts simulés: http://localhost:${PORT}/posts`);
});
