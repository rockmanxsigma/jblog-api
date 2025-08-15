import mongoose from 'mongoose';
import { config } from 'dotenv';
import Comment from './src/models/Comment.js';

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

// Test de création d'un commentaire
const testCommentCreation = async () => {
  try {
    console.log('\n🧪 Test de création de commentaire...');
    
    // Créer un commentaire de test
    const testComment = new Comment({
      content: 'Ceci est un commentaire de test pour vérifier l\'approbation par défaut',
      author: new mongoose.Types.ObjectId(), // ID fictif pour le test
      post: new mongoose.Types.ObjectId(), // ID fictif pour le test
      isApproved: undefined // Ne pas définir explicitement
    });

    // Vérifier la valeur par défaut
    console.log('📝 Commentaire créé avec isApproved:', testComment.isApproved);
    console.log('📅 approvedAt:', testComment.approvedAt);
    console.log('👤 approvedBy:', testComment.approvedBy);

    if (testComment.isApproved === true) {
      console.log('✅ SUCCÈS: Le commentaire est approuvé par défaut');
    } else {
      console.log('❌ ÉCHEC: Le commentaire n\'est pas approuvé par défaut');
    }

    // Vérifier le schéma
    console.log('\n📋 Schéma du modèle Comment:');
    console.log('isApproved default:', Comment.schema.path('isApproved').defaultValue);
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
};

// Fonction principale
const main = async () => {
  await connectDB();
  await testCommentCreation();
  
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
