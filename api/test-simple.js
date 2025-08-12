const http = require('http');

const API_URL = 'http://localhost:5000';

function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const jsonBody = JSON.parse(body);
          resolve({ status: res.statusCode, data: jsonBody });
        } catch (error) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function testAuth() {
  try {
    console.log('🧪 Test de l\'API d\'authentification...\n');

    // Test 1: Vérifier que l'API répond
    console.log('1️⃣ Test de la route racine...');
    const rootResponse = await makeRequest('/');
    console.log('✅ Route racine:', rootResponse.data.message);
    console.log('📋 Endpoints disponibles:', rootResponse.data.endpoints.auth);
    console.log('');

    // Test 2: Test d'inscription
    console.log('2️⃣ Test d\'inscription...');
    const registerResponse = await makeRequest('/auth/register', 'POST', {
      username: 'testuser',
      email: 'test@test.com',
      password: 'test123'
    });
    
    console.log('📊 Statut inscription:', registerResponse.status);
    console.log('📝 Réponse inscription:', registerResponse.data);
    console.log('');

    // Test 3: Test de connexion
    console.log('3️⃣ Test de connexion...');
    const loginResponse = await makeRequest('/auth/login', 'POST', {
      email: 'test@test.com',
      password: 'test123'
    });
    
    console.log('📊 Statut connexion:', loginResponse.status);
    console.log('📝 Réponse connexion:', loginResponse.data);
    
    if (loginResponse.data.success && loginResponse.data.token) {
      console.log('🎉 Connexion réussie ! Token reçu:', loginResponse.data.token.substring(0, 20) + '...');
      
      // Test 4: Test du profil avec token
      console.log('\n4️⃣ Test du profil utilisateur...');
      const profileResponse = await makeRequest('/auth/profile', 'GET');
      
      console.log('📊 Statut profil:', profileResponse.status);
      console.log('📝 Réponse profil:', profileResponse.data);
    }
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
  }
}

testAuth();
