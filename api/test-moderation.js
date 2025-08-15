import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000';
let authToken = '';

// Fonction pour se connecter et obtenir un token
async function login(username, password) {
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    
    if (data.success) {
      authToken = data.token;
      console.log(`✅ Connecté en tant que ${username}`);
      return true;
    } else {
      console.log(`❌ Échec de connexion: ${data.message}`);
      return false;
    }
  } catch (error) {
    console.error('❌ Erreur de connexion:', error.message);
    return false;
  }
}

// Fonction pour tester les endpoints de modération
async function testModerationEndpoints() {
  if (!authToken) {
    console.log('❌ Token d\'authentification manquant');
    return;
  }

  const headers = {
    'Authorization': `Bearer ${authToken}`,
    'Content-Type': 'application/json'
  };

  console.log('\n🧪 Test des endpoints de modération...\n');

  // 1. Test des statistiques de modération
  console.log('1️⃣ Test des statistiques de modération...');
  try {
    const statsResponse = await fetch(`${API_BASE}/moderation/stats`, { headers });
    const statsData = await statsResponse.json();
    
    if (statsResponse.ok) {
      console.log('✅ Statistiques récupérées:', statsData.data);
    } else {
      console.log('❌ Erreur statistiques:', statsData.message);
    }
  } catch (error) {
    console.log('❌ Erreur lors de la récupération des statistiques:', error.message);
  }

  // 2. Test des commentaires en attente
  console.log('\n2️⃣ Test des commentaires en attente...');
  try {
    const pendingResponse = await fetch(`${API_BASE}/moderation/comments/pending`, { headers });
    const pendingData = await pendingResponse.json();
    
    if (pendingResponse.ok) {
      console.log('✅ Commentaires en attente récupérés:', pendingData.data.length);
      if (pendingData.data.length > 0) {
        console.log('   Premier commentaire:', {
          id: pendingData.data[0]._id,
          content: pendingData.data[0].content.substring(0, 50) + '...',
          author: pendingData.data[0].author.username
        });
      }
    } else {
      console.log('❌ Erreur commentaires en attente:', pendingData.message);
    }
  } catch (error) {
    console.log('❌ Erreur lors de la récupération des commentaires en attente:', error.message);
  }

  // 3. Test des commentaires signalés
  console.log('\n3️⃣ Test des commentaires signalés...');
  try {
    const reportedResponse = await fetch(`${API_BASE}/moderation/comments/reported`, { headers });
    const reportedData = await reportedResponse.json();
    
    if (reportedResponse.ok) {
      console.log('✅ Commentaires signalés récupérés:', reportedData.data.length);
    } else {
      console.log('❌ Erreur commentaires signalés:', reportedData.message);
    }
  } catch (error) {
    console.log('❌ Erreur lors de la récupération des commentaires signalés:', error.message);
  }

  // 4. Test de création d'un commentaire (pour tester l'approbation automatique)
  console.log('\n4️⃣ Test de création de commentaire...');
  try {
    const commentResponse = await fetch(`${API_BASE}/comments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        content: 'Commentaire de test pour la modération - ' + new Date().toISOString(),
        postId: '507f1f77bcf86cd799439011' // ID fictif pour le test
      })
    });

    const commentData = await commentResponse.json();
    
    if (commentResponse.ok) {
      console.log('✅ Commentaire créé:', {
        id: commentData.data._id,
        isApproved: commentData.data.isApproved,
        message: commentData.message
      });
    } else {
      console.log('❌ Erreur création commentaire:', commentData.message);
    }
  } catch (error) {
    console.log('❌ Erreur lors de la création du commentaire:', error.message);
  }
}

// Fonction principale
async function main() {
  console.log('🚀 Test de la modération des commentaires - API JGazette\n');

  // Test avec un compte modérateur (si disponible)
  const testAccounts = [
    { username: 'moderator', password: 'password123' },
    { username: 'admin', password: 'password123' },
    { username: 'publisher', password: 'password123' }
  ];

  let connected = false;
  
  for (const account of testAccounts) {
    console.log(`🔐 Tentative de connexion avec ${account.username}...`);
    connected = await login(account.username, account.password);
    if (connected) break;
  }

  if (!connected) {
    console.log('\n❌ Impossible de se connecter avec un compte privilégié');
    console.log('💡 Créez un compte modérateur ou admin pour tester la modération');
    return;
  }

  // Tester les endpoints de modération
  await testModerationEndpoints();

  console.log('\n🎉 Tests terminés !');
  console.log('\n📋 Prochaines étapes:');
  console.log('   1. Vérifier que l\'API démarre sans erreur');
  console.log('   2. Tester avec un vrai post ID');
  console.log('   3. Créer l\'interface de modération côté frontend');
}

// Exécuter les tests
main().catch(console.error);
