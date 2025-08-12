#!/usr/bin/env python3
"""
Script de test pour la fonctionnalité de like
"""

import requests
import json

# Configuration
API_BASE_URL = "http://localhost:5000"  # Supprimé /api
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
            print(f"   Auteur ID: {first_post['author']}")
            print(f"   Likes: {first_post.get('likesCount', 0)}")
            return first_post['_id']
    else:
        print(f"❌ Échec de récupération des posts: {response.status_code}")
        print(f"   Réponse: {response.text}")
    
    return None

def test_toggle_like(token, post_id):
    """Tester le toggle like sur un post"""
    print(f"\n❤️ Test du toggle like sur le post {post_id}...")
    
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.post(f"{API_BASE_URL}/posts/{post_id}/like", headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        print("✅ Like toggle réussi")
        print(f"   Message: {data['message']}")
        print(f"   Est liké: {data['data']['isLiked']}")
        print(f"   Nombre de likes: {data['data']['likesCount']}")
        return True
    else:
        print(f"❌ Échec du toggle like: {response.status_code}")
        print(f"   Réponse: {response.text}")
        return False

def test_get_post_details(token, post_id):
    """Récupérer les détails d'un post après like"""
    print(f"\n📖 Récupération des détails du post {post_id}...")
    
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{API_BASE_URL}/posts/slug/introduction-nodejs-express", headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        post = data['data']
        print("✅ Détails du post récupérés")
        print(f"   Titre: {post['title']}")
        print(f"   Auteur ID: {post['author']}")
        print(f"   Likes: {post.get('likesCount', 0)}")
        print(f"   Array likes: {len(post.get('likes', []))}")
    else:
        print(f"❌ Échec de récupération des détails: {response.status_code}")
        print(f"   Réponse: {response.text}")

def main():
    """Fonction principale de test"""
    print("🧪 Test de la fonctionnalité de like")
    print("=" * 50)
    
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
    
    # Test du toggle like
    like_success = test_toggle_like(token, post_id)
    if not like_success:
        print("❌ Impossible de continuer sans like réussi")
        return
    
    # Test de récupération des détails du post
    test_get_post_details(token, post_id)
    
    print("\n🎉 Tests terminés !")

if __name__ == "__main__":
    main()
