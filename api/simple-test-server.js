// Serveur de test très simple
import http from 'http';
import { URL } from 'url';

const PORT = 5000;

const server = http.createServer((req, res) => {
  // Configuration CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;
  const query = Object.fromEntries(url.searchParams);

  console.log(`${req.method} ${path}`, query);

  if (path === '/posts' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      data: [
        {
          _id: '1',
          title: 'Post de test - API fonctionne !',
          content: 'Ceci est un post de test pour vérifier que l\'API répond correctement.',
          slug: 'post-de-test',
          tags: ['test', 'api'],
          featuredImage: 'https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Test+API',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          title: 'Deuxième post de test',
          content: 'Un autre post pour tester la pagination.',
          slug: 'deuxieme-post',
          tags: ['test', 'pagination'],
          featuredImage: 'https://via.placeholder.com/800x400/10B981/FFFFFF?text=Post+2',
          createdAt: new Date().toISOString()
        }
      ],
      pagination: {
        page: parseInt(query.page) || 1,
        limit: parseInt(query.limit) || 10,
        total: 2
      }
    }));
  } else if (path === '/test') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      message: 'API de test fonctionne !',
      timestamp: new Date().toISOString(),
      status: 'OK'
    }));
  } else if (path === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      message: 'API de test JGazette',
      version: '1.0.0',
      endpoints: {
        test: '/test',
        posts: '/posts?page=1&limit=10'
      }
    }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      message: 'Route non trouvée',
      path: path
    }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Serveur de test démarré sur http://localhost:${PORT}`);
  console.log(`📝 Testez avec: http://localhost:${PORT}/test`);
  console.log(`📝 Posts simulés: http://localhost:${PORT}/posts`);
  console.log(`🌐 Accueil: http://localhost:${PORT}/`);
  console.log(`\n💡 Appuyez sur Ctrl+C pour arrêter le serveur`);
});

// Gestion de l'arrêt gracieux
process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt du serveur...');
  server.close(() => {
    console.log('✅ Serveur arrêté');
    process.exit(0);
  });
});
