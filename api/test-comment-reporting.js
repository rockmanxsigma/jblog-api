import mongoose from 'mongoose';
import { config } from 'dotenv';
import Comment from './src/models/Comment.js';
import User from './src/models/User.js';

// Charger les variables d'environnement
config();

// Connexion à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');
  } catch (error) {
    console.error('❌ Erreur de connexion à MongoDB:', error);
    process.exit(1);
  }
};

// Test de signalement de commentaire
const testCommentReporting = async () => {
  try {
    console.log('\n🧪 Test de signalement de commentaire...');
    
    // Créer un utilisateur de test (signaleur)
    const reporter = new User({
      username: 'test_reporter',
      email: 'reporter@test.com',
      password: 'password123',
      role: 'user'
    });
    
    // Créer un commentaire de test
    const testComment = new Comment({
      content: 'Ceci est un commentaire de test pour le signalement',
      author: new mongoose.Types.ObjectId(), // ID fictif
      post: new mongoose.Types.ObjectId()    // ID fictif
    });

    console.log('📝 Commentaire de test créé:');
    console.log('- ID:', testComment._id);
    console.log('- Content:', testComment.content);
    console.log('- isApproved:', testComment.isApproved);
    console.log('- Reports count:', testComment.reports.length);

    // Test 1: Vérifier la méthode addReport
    console.log('\n1️⃣ Test de la méthode addReport:');
    try {
      testComment.addReport(
        reporter._id, 
        'spam', 
        'Ce commentaire est du spam'
      );
      console.log('✅ addReport exécutée avec succès');
      console.log('- Nouveau nombre de reports:', testComment.reports.length);
      console.log('- Premier report:', testComment.reports[0]);
    } catch (error) {
      console.error('❌ Erreur dans addReport:', error);
    }

    // Test 2: Vérifier la validation du schéma
    console.log('\n2️⃣ Test de validation du schéma:');
    try {
      const validationError = testComment.validateSync();
      if (validationError) {
        console.log('❌ Erreurs de validation:');
        Object.keys(validationError.errors).forEach(key => {
          console.log(`  - ${key}: ${validationError.errors[key].message}`);
        });
      } else {
        console.log('✅ Aucune erreur de validation');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la validation:', error);
    }

    // Test 3: Vérifier la structure des reports
    console.log('\n3️⃣ Structure des reports:');
    if (testComment.reports.length > 0) {
      const report = testComment.reports[0];
      console.log('- reportedBy:', report.reportedBy);
      console.log('- reason:', report.reason);
      console.log('- description:', report.description);
      console.log('- reportedAt:', report.reportedAt);
      console.log('- status:', report.status);
      
      // Vérifier les types
      console.log('- reportedBy type:', typeof report.reportedBy);
      console.log('- reason type:', typeof report.reason);
      console.log('- description type:', typeof report.description);
    }

    // Test 4: Simuler la sauvegarde
    console.log('\n4️⃣ Test de sauvegarde simulée:');
    try {
      // Vérifier que tous les champs requis sont présents
      const requiredFields = ['reportedBy', 'reason', 'reportedAt', 'status'];
      const missingFields = requiredFields.filter(field => {
        if (testComment.reports.length === 0) return true;
        return !testComment.reports[0][field];
      });
      
      if (missingFields.length > 0) {
        console.log('❌ Champs manquants:', missingFields);
      } else {
        console.log('✅ Tous les champs requis sont présents');
      }
    } catch (error) {
      console.error('❌ Erreur lors du test de sauvegarde:', error);
    }

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
};

// Fonction principale
const main = async () => {
  await connectDB();
  await testCommentReporting();
  
  console.log('\n🏁 Test terminé');
  process.exit(0);
};

// Gestion des erreurs
process.on('unhandledRejection', (err) => {
  console.error('❌ Erreur non gérée:', err);
  process.exit(1);
});

// Lancer le test
main();
