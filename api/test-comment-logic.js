import Comment from './src/models/Comment.js';

console.log('🧪 Test de la logique de création de commentaires\n');

// Test 1: Vérifier le schéma
console.log('1️⃣ Test du schéma Comment:');
console.log('- isApproved default:', Comment.schema.path('isApproved').defaultValue);
console.log('- isApproved type:', Comment.schema.path('isApproved').instance);

// Test 2: Créer un commentaire de test
console.log('\n2️⃣ Test de création de commentaire:');
const testComment = new Comment({
  content: 'Ceci est un commentaire de test',
  author: '507f1f77bcf86cd799439011', // ID fictif
  post: '507f1f77bcf86cd799439012'    // ID fictif
});

console.log('Commentaire créé:');
console.log('- content:', testComment.content);
console.log('- author:', testComment.author);
console.log('- post:', testComment.post);
console.log('- isApproved:', testComment.isApproved);
console.log('- createdAt:', testComment.createdAt);

// Test 3: Vérifier le comportement par défaut
console.log('\n3️⃣ Vérification du comportement par défaut:');
if (testComment.isApproved === true) {
  console.log('✅ SUCCÈS: isApproved est true par défaut');
} else {
  console.log('❌ ÉCHEC: isApproved n\'est pas true par défaut');
  console.log('Valeur actuelle:', testComment.isApproved);
}

// Test 4: Vérifier que le commentaire est prêt à être affiché
console.log('\n4️⃣ Vérification de l\'état du commentaire:');
const isReadyToDisplay = testComment.isApproved === true;
console.log('Commentaire prêt à être affiché:', isReadyToDisplay ? '✅ OUI' : '❌ NON');

// Test 5: Simuler la logique du contrôleur
console.log('\n5️⃣ Simulation de la logique du contrôleur:');
console.log('Dans le contrôleur, le commentaire est créé avec:');
console.log('- content.trim():', testComment.content);
console.log('- author: userId');
console.log('- post: postId');
console.log('- parentComment: parentCommentId || null');
console.log('- isApproved: valeur par défaut du schéma (true)');

console.log('\n🏁 Test terminé');

if (testComment.isApproved === true) {
  console.log('\n🎉 CONCLUSION: La logique de modération a posteriori est correctement configurée!');
  console.log('Les commentaires seront affichés par défaut et modérés après publication.');
} else {
  console.log('\n⚠️ ATTENTION: La configuration n\'est pas correcte.');
  console.log('Vérifiez que isApproved a bien default: true dans le schéma.');
}
