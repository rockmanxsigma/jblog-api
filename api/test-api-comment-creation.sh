#!/bin/bash

echo "🧪 Test de l'API de création de commentaires"
echo "=============================================="

# URL de base de l'API
API_BASE="http://localhost:5000"

# Test 1: Vérifier que l'API est accessible
echo -e "\n1️⃣ Test de connectivité API..."
if curl -s "$API_BASE" > /dev/null; then
    echo "✅ API accessible"
else
    echo "❌ API non accessible. Assurez-vous qu'elle soit démarrée sur le port 5000"
    exit 1
fi

# Test 2: Vérifier la route des commentaires
echo -e "\n2️⃣ Test de la route des commentaires..."
COMMENTS_RESPONSE=$(curl -s "$API_BASE/comments")
if echo "$COMMENTS_RESPONSE" | grep -q "comments"; then
    echo "✅ Route des commentaires accessible"
else
    echo "❌ Route des commentaires non accessible"
    echo "Réponse: $COMMENTS_RESPONSE"
fi

# Test 3: Vérifier la documentation de l'API
echo -e "\n3️⃣ Test de la documentation API..."
DOC_RESPONSE=$(curl -s "$API_BASE/")
if echo "$DOC_RESPONSE" | grep -q "moderation"; then
    echo "✅ Documentation API accessible avec routes de modération"
else
    echo "⚠️ Documentation API accessible mais routes de modération non visibles"
fi

echo -e "\n🏁 Tests terminés"
echo -e "\n📝 Pour tester la création de commentaires, vous devez:"
echo "1. Démarrer l'API: npm start"
echo "2. Vous connecter via l'interface web"
echo "3. Créer un commentaire sur un post"
echo "4. Vérifier qu'il apparaît immédiatement"
