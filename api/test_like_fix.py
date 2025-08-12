#!/usr/bin/env python3
"""
Script de test pour vérifier que le like fonctionne sans boucle infinie
"""

import requests
import json
import time

# Configuration
API_BASE_URL = "http://localhost:5000"
TEST_USER = {
    "email": "jean.dupont@example.com",
    "password": "password123"
}

def test_login():
    """Tester la connexion d'un utilisateur"""
    print("🔐 Test de connexion...")
    
    response = requests.post(f"{API_BASE_URL}/auth/login", json=TEST_USER)
    
    if response.status_code == 200:
        data = response.json()
        print("✅ Connexion réussie")
        print(f"   Utilisateur: {data['user']['username']}")
        print(f"   Rôle: {data['user']['role']}")
        return data['token']
    else:
        print(f"❌ Échec de la connexion: {response.status_code}")
        print(f"   Réponse: {response.text}")
        return None

def test_get_posts(token):
    """Récupérer la liste des posts"""
    print("\n📝 Récupération des posts...")
    
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{API_BASE_URL}/posts", headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        posts = data['data']
        print(f"✅ {len(posts)} posts récupérés")
        
        # Afficher le premier post
        if posts:
            first_post = posts[0]
            print(f"   Premier post: {first_post['title']}")
            print(f"   Auteur: {first_post.get('author', 'Non défini')}")
            print(f"   Likes: {first_post.get('likesCount', 0)}")
            return first_post['_id']
    else:
        print(f"❌ Échec de récupération des posts: {response.status_code}")
        print(f"   Réponse: {response.text}")
    
    return None

def test_multiple_likes(token, post_id):
    """Tester plusieurs likes consécutifs pour vérifier qu'il n'y a pas de boucle"""
    print(f"\n❤️ Test de plusieurs likes consécutifs sur le post {post_id}...")
    
    headers = {"Authorization": f"Bearer {token}"}
    
    for i in range(3):
        print(f"\n   Tentative {i + 1}:")
        
        # Récupérer l'état actuel du post
        response = requests.get(f"{API_BASE_URL}/posts/{post_id}", headers=headers)
        if response.status_code == 200:
            post_data = response.json()
            current_likes = post_data['data'].get('likesCount', 0)
            print(f"     Likes avant: {current_likes}")
        
        # Toggle like
        response = requests.post(f"{API_BASE_URL}/posts/{post_id}/like", headers=headers)
        if response.status_code == 200:
            data = response.json()
            print(f"     ✅ Like toggle réussi: {data['message']}")
            print(f"     Est liké: {data['data']['isLiked']}")
            print(f"     Nouveau nombre de likes: {data['data']['likesCount']}")
        else:
            print(f"     ❌ Échec du toggle like: {response.status_code}")
            print(f"     Réponse: {response.text}")
        
        # Attendre un peu entre les tentatives
        time.sleep(1)

def main():
    """Fonction principale de test"""
    print("🧪 Test de la fonctionnalité de like (sans boucle infinie)")
    print("=" * 60)
    
    # Test de connexion
    token = test_login()
    if not token:
        print("❌ Impossible de continuer sans token d'authentification")
        return
    
    # Test de récupération des posts
    post_id = test_get_posts(token)
    if not post_id:
        print("❌ Impossible de continuer sans post")
        return
    
    # Test de plusieurs likes consécutifs
    test_multiple_likes(token, post_id)
    
    print("\n🎉 Tests terminés !")
    print("💡 Vérifiez dans l'interface Angular que le bouton like ne clignote plus")

if __name__ == "__main__":
    main()
