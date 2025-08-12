import fetch from 'node-fetch';

const API_URL = 'http://localhost:5000';

async function testAuth() {
  try {
    console.log('🧪 Test de l\'API d\'authentification...\n');

    // Test 1: Vérifier que l'API répond
    console.log('1️⃣ Test de la route racine...');
    const rootResponse = await fetch(`${API_URL}/`);
    const rootData = await rootResponse.json();
    console.log('✅ Route racine:', rootData.message);
    console.log('📋 Endpoints disponibles:', rootData.endpoints.auth);
    console.log('');

    // Test 2: Test d'inscription
    console.log('2️⃣ Test d\'inscription...');
    const registerResponse = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: 'testuser',
        email: 'test@test.com',
        password: 'test123'
      })
    });
    
    const registerData = await registerResponse.json();
    console.log('📊 Statut inscription:', registerResponse.status);
    console.log('📝 Réponse inscription:', registerData);
    console.log('');

    // Test 3: Test de connexion
    console.log('3️⃣ Test de connexion...');
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'test@test.com',
        password: 'test123'
      })
    });
    
    const loginData = await loginResponse.json();
    console.log('📊 Statut connexion:', loginResponse.status);
    console.log('📝 Réponse connexion:', loginData);
    
    if (loginData.success && loginData.token) {
      console.log('🎉 Connexion réussie ! Token reçu:', loginData.token.substring(0, 20) + '...');
      
      // Test 4: Test du profil avec token
      console.log('\n4️⃣ Test du profil utilisateur...');
      const profileResponse = await fetch(`${API_URL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${loginData.token}`
        }
      });
      
      const profileData = await profileResponse.json();
      console.log('📊 Statut profil:', profileResponse.status);
      console.log('📝 Réponse profil:', profileData);
    }
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
  }
}

testAuth();
