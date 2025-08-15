import mongoose from 'mongoose';
import { config } from 'dotenv';
import Comment from './src/models/Comment.js';

// Charger les variables d'environnement
config();

console.log('🔍 Débogage de l\'erreur 400 lors du signalement de commentaires\n');

// Test 1: Vérifier le schéma des reports
console.log('1️⃣ Vérification du schéma des reports:');
const reportSchema = Comment.schema.path('reports');
console.log('- Type:', reportSchema.instance);
console.log('- Schéma complet:', JSON.stringify(reportSchema.schema, null, 2));

// Test 2: Vérifier les validations du schéma
console.log('\n2️⃣ Validations du schéma:');
const reasonEnum = Comment.schema.path('reports.reason');
console.log('- Reason enum:', reasonEnum.enumValues);
console.log('- Reason required:', reasonEnum.isRequired);

// Test 3: Créer un commentaire avec un report valide
console.log('\n3️⃣ Test de création de commentaire avec report:');
try {
  const testComment = new Comment({
    content: 'Test commentaire',
    author: new mongoose.Types.ObjectId(),
    post: new mongoose.Types.ObjectId(),
    reports: [{
      reportedBy: new mongoose.Types.ObjectId(),
      reason: 'spam',
      description: 'Test description',
      reportedAt: new Date(),
      status: 'pending'
    }]
  });

  console.log('✅ Commentaire créé avec report');
  console.log('- Reports count:', testComment.reports.length);
  console.log('- Premier report reason:', testComment.reports[0].reason);
  console.log('- Premier report status:', testComment.reports[0].status);

  // Vérifier la validation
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
  console.error('❌ Erreur lors de la création:', error);
}

// Test 4: Vérifier la méthode addReport
console.log('\n4️⃣ Test de la méthode addReport:');
try {
  const comment = new Comment({
    content: 'Test commentaire',
    author: new mongoose.Types.ObjectId(),
    post: new mongoose.Types.ObjectId()
  });

  const reporterId = new mongoose.Types.ObjectId();
  console.log('Reporter ID:', reporterId);
  console.log('Reporter ID type:', typeof reporterId);
  console.log('Reporter ID instanceof ObjectId:', reporterId instanceof mongoose.Types.ObjectId);

  comment.addReport(reporterId, 'spam', 'Test description');
  console.log('✅ addReport exécutée');
  console.log('- Reports count après addReport:', comment.reports.length);
  
  if (comment.reports.length > 0) {
    const report = comment.reports[0];
    console.log('- Report structure:');
    console.log('  - reportedBy:', report.reportedBy);
    console.log('  - reason:', report.reason);
    console.log('  - description:', report.description);
    console.log('  - status:', report.status);
    console.log('  - reportedAt:', report.reportedAt);
  }

} catch (error) {
  console.error('❌ Erreur dans addReport:', error);
}

// Test 5: Vérifier les types de données
console.log('\n5️⃣ Vérification des types de données:');
try {
  const comment = new Comment({
    content: 'Test commentaire',
    author: new mongoose.Types.ObjectId(),
    post: new mongoose.Types.ObjectId()
  });

  // Test avec différents types de données
  const testCases = [
    { reason: 'spam', description: 'Test' },
    { reason: 'inappropriate', description: '' },
    { reason: 'harassment', description: null },
    { reason: 'offensive', description: undefined }
  ];

  testCases.forEach((testCase, index) => {
    console.log(`\nTest case ${index + 1}:`, testCase);
    try {
      comment.addReport(
        new mongoose.Types.ObjectId(),
        testCase.reason,
        testCase.description
      );
      console.log('✅ Succès');
    } catch (error) {
      console.log('❌ Erreur:', error.message);
    }
  });

} catch (error) {
  console.error('❌ Erreur lors du test des types:', error);
}

console.log('\n🏁 Débogage terminé');
console.log('\n📝 Points à vérifier:');
console.log('1. Les données envoyées depuis le frontend');
console.log('2. La validation du schéma Mongoose');
console.log('3. Les types de données dans la requête');
console.log('4. Les logs de l\'API pour plus de détails');
