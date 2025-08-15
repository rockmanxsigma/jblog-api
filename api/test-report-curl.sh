#!/bin/bash

echo "🧪 Test de l'API de signalement de commentaires"
echo "==============================================="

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

# Test 2: Test de signalement sans authentification (doit échouer)
echo -e "\n2️⃣ Test de signalement sans authentification..."
REPORT_RESPONSE=$(curl -s -X POST "$API_BASE/moderation/comments/test123/report" \
  -H "Content-Type: application/json" \
  -d '{"reason": "spam", "description": "Test"}')
echo "Réponse (sans auth): $REPORT_RESPONSE"

# Test 3: Test de signalement avec données invalides (doit échouer)
echo -e "\n3️⃣ Test de signalement avec données invalides..."
INVALID_RESPONSE=$(curl -s -X POST "$API_BASE/moderation/comments/test123/report" \
  -H "Content-Type: application/json" \
  -d '{}')
echo "Réponse (données invalides): $INVALID_RESPONSE"

# Test 4: Test de signalement avec raison manquante (doit échouer)
echo -e "\n4️⃣ Test de signalement avec raison manquante..."
NO_REASON_RESPONSE=$(curl -s -X POST "$API_BASE/moderation/comments/test123/report" \
  -H "Content-Type: application/json" \
  -d '{"description": "Test sans raison"}')
echo "Réponse (sans raison): $NO_REASON_RESPONSE"

# Test 5: Test de signalement avec raison invalide (doit échouer)
echo -e "\n5️⃣ Test de signalement avec raison invalide..."
INVALID_REASON_RESPONSE=$(curl -s -X POST "$API_BASE/moderation/comments/test123/report" \
  -H "Content-Type: application/json" \
  -d '{"reason": "invalid_reason", "description": "Test"}')
echo "Réponse (raison invalide): $INVALID_REASON_RESPONSE"

echo -e "\n🏁 Tests terminés"
echo -e "\n📝 Analyse des erreurs:"
echo "- Test 2: Doit retourner 401 (non authentifié)"
echo "- Test 3: Doit retourner 400 (données manquantes)"
echo "- Test 4: Doit retourner 400 (raison manquante)"
echo "- Test 5: Doit retourner 400 (raison invalide)"
echo -e "\n🔍 Si vous obtenez une erreur 400 inattendue, vérifiez:"
echo "1. La structure des données envoyées"
echo "2. La validation côté serveur"
echo "3. Les logs de l'API pour plus de détails"
