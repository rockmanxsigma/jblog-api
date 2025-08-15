import Comment from './src/models/Comment.js';

console.log('🧪 Test de validation du schéma Comment...\n');

// Vérifier le schéma
console.log('📋 Informations du schéma:');
console.log('- isApproved default:', Comment.schema.path('isApproved').defaultValue);
console.log('- isApproved type:', Comment.schema.path('isApproved').instance);
console.log('- approvedAt type:', Comment.schema.path('approvedAt')?.instance || 'Non défini');
console.log('- approvedBy type:', Comment.schema.path('approvedBy')?.instance || 'Non défini');

// Créer un commentaire de test (sans sauvegarder)
const testComment = new Comment({
  content: 'Test commentaire',
  author: '507f1f77bcf86cd799439011', // ID fictif
  post: '507f1f77bcf86cd799439012'    // ID fictif
});

console.log('\n📝 Commentaire de test créé:');
console.log('- isApproved:', testComment.isApproved);
console.log('- approvedAt:', testComment.approvedAt);
console.log('- approvedBy:', testComment.approvedBy);

// Vérifier le résultat
if (testComment.isApproved === true) {
  console.log('\n✅ SUCCÈS: Le commentaire est approuvé par défaut');
} else {
  console.log('\n❌ ÉCHEC: Le commentaire n\'est pas approuvé par défaut');
  console.log('Valeur actuelle:', testComment.isApproved);
}

console.log('\n🏁 Test terminé');
