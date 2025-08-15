const { exec } = require('child_process');

console.log('🔍 Test de compilation TypeScript...');

exec('npx tsc --noEmit', { cwd: './src' }, (error, stdout, stderr) => {
  if (error) {
    console.error('❌ Erreurs de compilation détectées:');
    console.error(stderr);
    process.exit(1);
  }
  
  if (stderr) {
    console.log('⚠️  Avertissements:');
    console.log(stderr);
  }
  
  console.log('✅ Aucune erreur de compilation détectée');
  console.log('📝 Sortie:', stdout);
});
