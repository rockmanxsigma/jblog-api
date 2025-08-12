// Script de vérification MongoDB
import mongoose from 'mongoose';

const checkMongo = async () => {
  try {
    console.log('🔍 Vérification de la connexion MongoDB...');
    const conn = await mongoose.connect('mongodb://localhost:27017/jgazette');
    console.log(`✅ MongoDB connecté: ${conn.connection.host}`);
    await mongoose.disconnect();
    console.log('✅ Connexion testée avec succès');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur de connexion MongoDB:', error.message);
    console.log('💡 Assurez-vous que MongoDB est démarré sur localhost:27017');
    process.exit(1);
  }
};

checkMongo();
