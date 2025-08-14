import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Comment from './api/src/models/Comment.js';

dotenv.config();

async function testNestedReplies() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Créer un commentaire parent
    const parentComment = new Comment({
      content: 'Commentaire parent de test',
      author: '507f1f77bcf86cd799439011', // ID fictif, à remplacer par un vrai ID d'utilisateur
      post: '507f1f77bcf86cd799439012', // ID fictif, à remplacer par un vrai ID de post
      parentComment: null
    });

    await parentComment.save();
    console.log('✅ Commentaire parent créé:', parentComment._id);

    // Créer une réponse au commentaire parent
    const reply = new Comment({
      content: 'Réponse au commentaire parent',
      author: '507f1f77bcf86cd799439013', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: parentComment._id
    });

    await reply.save();
    console.log('✅ Réponse créée:', reply._id);

    // Créer une réponse à la réponse
    const replyToReply = new Comment({
      content: 'Réponse à la réponse (niveau 3)',
      author: '507f1f77bcf86cd799439014', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: reply._id
    });

    await replyToReply.save();
    console.log('✅ Réponse à la réponse créée:', replyToReply._id);

    // Mettre à jour le commentaire parent avec la réponse
    await Comment.findByIdAndUpdate(parentComment._id, {
      $push: { replies: reply._id }
    });

    // Mettre à jour la réponse avec la réponse à la réponse
    await Comment.findByIdAndUpdate(reply._id, {
      $push: { replies: replyToReply._id }
    });

    console.log('✅ Réponses liées aux commentaires parents');

    // Récupérer et afficher la structure complète
    const fullComment = await Comment.findById(parentComment._id)
      .populate('author', 'username')
      .populate({
        path: 'replies',
        populate: [
          { path: 'author', select: 'username' },
          {
            path: 'replies',
            populate: { path: 'author', select: 'username' }
          }
        ]
      });

    console.log('📋 Structure du commentaire avec réponses imbriquées:');
    console.log(JSON.stringify(fullComment, null, 2));

    console.log('✅ Test terminé avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

testNestedReplies();

import dotenv from 'dotenv';
import Comment from './api/src/models/Comment.js';

dotenv.config();

async function testNestedReplies() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Créer un commentaire parent
    const parentComment = new Comment({
      content: 'Commentaire parent de test',
      author: '507f1f77bcf86cd799439011', // ID fictif, à remplacer par un vrai ID d'utilisateur
      post: '507f1f77bcf86cd799439012', // ID fictif, à remplacer par un vrai ID de post
      parentComment: null
    });

    await parentComment.save();
    console.log('✅ Commentaire parent créé:', parentComment._id);

    // Créer une réponse au commentaire parent
    const reply = new Comment({
      content: 'Réponse au commentaire parent',
      author: '507f1f77bcf86cd799439013', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: parentComment._id
    });

    await reply.save();
    console.log('✅ Réponse créée:', reply._id);

    // Créer une réponse à la réponse
    const replyToReply = new Comment({
      content: 'Réponse à la réponse (niveau 3)',
      author: '507f1f77bcf86cd799439014', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: reply._id
    });

    await replyToReply.save();
    console.log('✅ Réponse à la réponse créée:', replyToReply._id);

    // Mettre à jour le commentaire parent avec la réponse
    await Comment.findByIdAndUpdate(parentComment._id, {
      $push: { replies: reply._id }
    });

    // Mettre à jour la réponse avec la réponse à la réponse
    await Comment.findByIdAndUpdate(reply._id, {
      $push: { replies: replyToReply._id }
    });

    console.log('✅ Réponses liées aux commentaires parents');

    // Récupérer et afficher la structure complète
    const fullComment = await Comment.findById(parentComment._id)
      .populate('author', 'username')
      .populate({
        path: 'replies',
        populate: [
          { path: 'author', select: 'username' },
          {
            path: 'replies',
            populate: { path: 'author', select: 'username' }
          }
        ]
      });

    console.log('📋 Structure du commentaire avec réponses imbriquées:');
    console.log(JSON.stringify(fullComment, null, 2));

    console.log('✅ Test terminé avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

testNestedReplies();

import dotenv from 'dotenv';
import Comment from './api/src/models/Comment.js';

dotenv.config();

async function testNestedReplies() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Créer un commentaire parent
    const parentComment = new Comment({
      content: 'Commentaire parent de test',
      author: '507f1f77bcf86cd799439011', // ID fictif, à remplacer par un vrai ID d'utilisateur
      post: '507f1f77bcf86cd799439012', // ID fictif, à remplacer par un vrai ID de post
      parentComment: null
    });

    await parentComment.save();
    console.log('✅ Commentaire parent créé:', parentComment._id);

    // Créer une réponse au commentaire parent
    const reply = new Comment({
      content: 'Réponse au commentaire parent',
      author: '507f1f77bcf86cd799439013', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: parentComment._id
    });

    await reply.save();
    console.log('✅ Réponse créée:', reply._id);

    // Créer une réponse à la réponse
    const replyToReply = new Comment({
      content: 'Réponse à la réponse (niveau 3)',
      author: '507f1f77bcf86cd799439014', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: reply._id
    });

    await replyToReply.save();
    console.log('✅ Réponse à la réponse créée:', replyToReply._id);

    // Mettre à jour le commentaire parent avec la réponse
    await Comment.findByIdAndUpdate(parentComment._id, {
      $push: { replies: reply._id }
    });

    // Mettre à jour la réponse avec la réponse à la réponse
    await Comment.findByIdAndUpdate(reply._id, {
      $push: { replies: replyToReply._id }
    });

    console.log('✅ Réponses liées aux commentaires parents');

    // Récupérer et afficher la structure complète
    const fullComment = await Comment.findById(parentComment._id)
      .populate('author', 'username')
      .populate({
        path: 'replies',
        populate: [
          { path: 'author', select: 'username' },
          {
            path: 'replies',
            populate: { path: 'author', select: 'username' }
          }
        ]
      });

    console.log('📋 Structure du commentaire avec réponses imbriquées:');
    console.log(JSON.stringify(fullComment, null, 2));

    console.log('✅ Test terminé avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

testNestedReplies();

import dotenv from 'dotenv';
import Comment from './api/src/models/Comment.js';

dotenv.config();

async function testNestedReplies() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Créer un commentaire parent
    const parentComment = new Comment({
      content: 'Commentaire parent de test',
      author: '507f1f77bcf86cd799439011', // ID fictif, à remplacer par un vrai ID d'utilisateur
      post: '507f1f77bcf86cd799439012', // ID fictif, à remplacer par un vrai ID de post
      parentComment: null
    });

    await parentComment.save();
    console.log('✅ Commentaire parent créé:', parentComment._id);

    // Créer une réponse au commentaire parent
    const reply = new Comment({
      content: 'Réponse au commentaire parent',
      author: '507f1f77bcf86cd799439013', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: parentComment._id
    });

    await reply.save();
    console.log('✅ Réponse créée:', reply._id);

    // Créer une réponse à la réponse
    const replyToReply = new Comment({
      content: 'Réponse à la réponse (niveau 3)',
      author: '507f1f77bcf86cd799439014', // ID fictif
      post: '507f1f77bcf86cd799439012',
      parentComment: reply._id
    });

    await replyToReply.save();
    console.log('✅ Réponse à la réponse créée:', replyToReply._id);

    // Mettre à jour le commentaire parent avec la réponse
    await Comment.findByIdAndUpdate(parentComment._id, {
      $push: { replies: reply._id }
    });

    // Mettre à jour la réponse avec la réponse à la réponse
    await Comment.findByIdAndUpdate(reply._id, {
      $push: { replies: replyToReply._id }
    });

    console.log('✅ Réponses liées aux commentaires parents');

    // Récupérer et afficher la structure complète
    const fullComment = await Comment.findById(parentComment._id)
      .populate('author', 'username')
      .populate({
        path: 'replies',
        populate: [
          { path: 'author', select: 'username' },
          {
            path: 'replies',
            populate: { path: 'author', select: 'username' }
          }
        ]
      });

    console.log('📋 Structure du commentaire avec réponses imbriquées:');
    console.log(JSON.stringify(fullComment, null, 2));

    console.log('✅ Test terminé avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

testNestedReplies();

