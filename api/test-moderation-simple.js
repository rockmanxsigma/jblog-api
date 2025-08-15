import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000';

// Test simple de l'endpoint de base
async function testBaseEndpoint() {
  try {
    console.log('🧪 Test de l\'endpoint de base...');
    
    const response = await fetch(`${API_BASE}/`);
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ API accessible');
      console.log('📋 Endpoints disponibles:', Object.keys(data.endpoints));
      
      if (data.endpoints.moderation) {
        console.log('✅ Endpoints de modération configurés:', data.endpoints.moderation);
      } else {
        console.log('❌ Endpoints de modération manquants');
      }
    } else {
      console.log('❌ Erreur API:', data.message);
    }
  } catch (error) {
    console.log('❌ Erreur de connexion:', error.message);
  }
}

// Test de l'endpoint de modération (sans authentification)
async function testModerationWithoutAuth() {
  try {
    console.log('\n🧪 Test des endpoints de modération sans authentification...');
    
    const endpoints = [
      '/moderation/stats',
      '/moderation/comments/pending',
      '/moderation/comments/reported'
    ];
    
    for (const endpoint of endpoints) {
      const response = await fetch(`${API_BASE}${endpoint}`);
      const data = await response.json();
      
      if (response.status === 401) {
        console.log(`✅ ${endpoint}: Authentification requise (401)`);
      } else if (response.status === 403) {
        console.log(`✅ ${endpoint}: Permissions insuffisantes (403)`);
      } else {
        console.log(`❌ ${endpoint}: Statut inattendu (${response.status})`);
      }
    }
  } catch (error) {
    console.log('❌ Erreur lors du test:', error.message);
  }
}

// Fonction principale
async function main() {
  console.log('🚀 Test simple de la modération des commentaires - API JGazette\n');
  
  await testBaseEndpoint();
  await testModerationWithoutAuth();
  
  console.log('\n🎉 Tests terminés !');
  console.log('\n📋 Prochaines étapes:');
  console.log('   1. Démarrer l\'API avec: npm start');
  console.log('   2. Tester avec un compte modérateur/admin');
  console.log('   3. Créer l\'interface de modération côté frontend');
}

// Exécuter les tests
main().catch(console.error);
