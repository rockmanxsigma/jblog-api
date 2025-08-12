#!/usr/bin/env python3
"""
Script de test pour vérifier la population des auteurs
"""

import requests
import json

# Configuration
API_BASE_URL = "http://localhost:5000"

def test_get_posts():
    """Tester la récupération des posts avec population des auteurs"""
    print("📝 Test de récupération des posts avec population des auteurs...")
    
    response = requests.get(f"{API_BASE_URL}/posts")
    
    if response.status_code == 200:
        data = response.json()
        posts = data['data']
        print(f"✅ {len(posts)} posts récupérés")
        
        # Afficher le premier post avec ses détails
        if posts:
            first_post = posts[0]
            print(f"\n📖 Premier post:")
            print(f"   Titre: {first_post['title']}")
            print(f"   Auteur: {first_post.get('author', 'Non défini')}")
            
            # Vérifier si l'auteur est un objet ou une chaîne
            if isinstance(first_post.get('author'), dict):
                author = first_post['author']
                print(f"   Auteur ID: {author.get('_id')}")
                print(f"   Username: {author.get('username')}")
                if 'profile' in author:
                    print(f"   Prénom: {author['profile'].get('firstName')}")
                    print(f"   Nom: {author['profile'].get('lastName')}")
            else:
                print(f"   Auteur (chaîne): {first_post['author']}")
            
            print(f"   Likes: {first_post.get('likesCount', 0)}")
            print(f"   Array likes: {len(first_post.get('likes', []))}")
        else:
            print("❌ Aucun post trouvé")
    else:
        print(f"❌ Échec de récupération des posts: {response.status_code}")
        print(f"   Réponse: {response.text}")

def test_get_post_by_slug():
    """Tester la récupération d'un post par slug avec population de l'auteur"""
    print("\n📖 Test de récupération d'un post par slug...")
    
    response = requests.get(f"{API_BASE_URL}/posts/slug/introduction-nodejs-express")
    
    if response.status_code == 200:
        data = response.json()
        post = data['data']
        print("✅ Post récupéré par slug")
        print(f"   Titre: {post['title']}")
        print(f"   Auteur: {post.get('author', 'Non défini')}")
        
        # Vérifier si l'auteur est un objet ou une chaîne
        if isinstance(post.get('author'), dict):
            author = post['author']
            print(f"   Auteur ID: {author.get('_id')}")
            print(f"   Username: {author.get('username')}")
            if 'profile' in author:
                print(f"   Prénom: {author['profile'].get('firstName')}")
                print(f"   Nom: {author['profile'].get('lastName')}")
        else:
            print(f"   Auteur (chaîne): {post['author']}")
        
        print(f"   Likes: {post.get('likesCount', 0)}")
        print(f"   Array likes: {len(post.get('likes', []))}")
    else:
        print(f"❌ Échec de récupération du post: {response.status_code}")
        print(f"   Réponse: {response.text}")

def main():
    """Fonction principale de test"""
    print("🧪 Test de la population des auteurs")
    print("=" * 50)
    
    # Test de récupération des posts
    test_get_posts()
    
    # Test de récupération d'un post par slug
    test_get_post_by_slug()
    
    print("\n🎉 Tests terminés !")

if __name__ == "__main__":
    main()
