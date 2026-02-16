/**
 * Seed Registration Questionnaire
 * 
 * Run this script to create a registration questionnaire in the database.
 * Usage: node scripts/seedRegistrationQuestionnaire.js
 */

const mongoose = require('mongoose');
require('dotenv').config();

const Question = require('../models/Question');
const Questionnaire = require('../models/Questionnaire');

const connectDB = require('../config/database');

const seedRegistrationQuestionnaire = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Delete existing registration questionnaire
    await Questionnaire.deleteMany({ isRegistrationQuestionnaire: true });
    console.log('Cleared existing registration questionnaires');

    // Create questions
    const questions = await Question.create([
      {
        text: 'Quel est votre prénom ?',
        type: 'text',
        order: 1,
        isRequired: true,
        category: 'personal',
        personalInfoField: 'firstName'
      },
      {
        text: 'Quel est votre nom ?',
        type: 'text',
        order: 2,
        isRequired: true,
        category: 'personal',
        personalInfoField: 'lastName'
      },
      {
        text: 'Quelle est votre date de naissance ?',
        type: 'date',
        order: 3,
        isRequired: false,
        category: 'personal',
        personalInfoField: 'dateOfBirth'
      },
      {
        text: 'Quel est votre genre ?',
        type: 'single_choice',
        options: ['Homme', 'Femme', 'Autre', 'Préfère ne pas répondre'],
        order: 4,
        isRequired: false,
        category: 'personal',
        personalInfoField: 'gender'
      },
      {
        text: 'Quel est votre statut professionnel ?',
        type: 'single_choice',
        options: [
          'Étudiant(e)',
          'Enseignant(e) / Professeur',
          'Chercheur(euse)',
          'Entrepreneur(euse) / CEO',
          'Employé(e) / Salarié(e)',
          'Fonctionnaire',
          'Freelance / Indépendant',
          'Sans emploi / En recherche',
          'Retraité(e)',
          'Autre'
        ],
        order: 5,
        isRequired: true,
        category: 'profession',
        personalInfoField: 'profession'
      },
      {
        text: 'Dans quel secteur travaillez-vous ou étudiez-vous ?',
        type: 'single_choice',
        options: [
          'Environnement / Écologie',
          'Agriculture / Pêche',
          'Tourisme / Hôtellerie',
          'Informatique / Technologie',
          'Commerce / Marketing',
          'Santé / Médecine',
          'Éducation / Formation',
          'Ingénierie',
          'Arts / Culture',
          'Droit / Administration',
          'Autre'
        ],
        order: 6,
        isRequired: true,
        category: 'profession',
        personalInfoField: 'sector'
      },
      {
        text: 'Quel est votre niveau d\'études ?',
        type: 'single_choice',
        options: [
          'Baccalauréat ou moins',
          'Licence (Bac+3)',
          'Master (Bac+5)',
          'Doctorat',
          'Formation professionnelle',
          'Autodidacte'
        ],
        order: 7,
        isRequired: true,
        category: 'education',
        personalInfoField: 'educationLevel'
      },
      {
        text: 'Si vous êtes étudiant(e), quel est votre établissement ?',
        type: 'text',
        order: 8,
        isRequired: false,
        category: 'education',
        personalInfoField: 'institution'
      },
      {
        text: 'Dans quelle ville habitez-vous ?',
        type: 'text',
        order: 9,
        isRequired: true,
        category: 'location',
        personalInfoField: 'address.city'
      },
      {
        text: 'Dans quel pays habitez-vous ?',
        type: 'single_choice',
        options: ['Tunisie', 'France', 'Algérie', 'Maroc', 'Autre'],
        order: 10,
        isRequired: true,
        category: 'location',
        personalInfoField: 'address.country'
      },
      {
        text: 'Quel est votre numéro de téléphone ?',
        type: 'text',
        order: 11,
        isRequired: false,
        category: 'contact',
        personalInfoField: 'phone'
      },
      {
        text: 'Comment avez-vous découvert Mahdia Blue & Green ?',
        type: 'single_choice',
        options: ['Réseaux sociaux', 'Bouche à oreille', 'Recherche Google', 'Événement local', 'Université / École', 'Autre'],
        order: 12,
        isRequired: true,
        category: 'discovery'
      },
      {
        text: 'Quels sujets vous intéressent le plus ?',
        type: 'multiple_choice',
        options: ['Économie bleue', 'Économie verte', 'Économie circulaire', 'Entrepreneuriat', 'Événements locaux', 'Tourisme durable', 'Agriculture durable', 'Innovation & Technologie'],
        order: 13,
        isRequired: true,
        category: 'interests'
      },
      {
        text: 'Êtes-vous entrepreneur ou souhaitez-vous le devenir ?',
        type: 'single_choice',
        options: ['Oui, je suis entrepreneur', 'Oui, je souhaite le devenir', 'Non, pas pour le moment'],
        order: 14,
        isRequired: true,
        category: 'entrepreneurship'
      },
      {
        text: 'Souhaitez-vous recevoir notre newsletter ?',
        type: 'boolean',
        order: 15,
        isRequired: false,
        category: 'preferences',
        personalInfoField: 'preferences.newsletter'
      },
      {
        text: 'Parlez-nous un peu de vous (bio courte)',
        type: 'text',
        order: 16,
        isRequired: false,
        category: 'personal',
        personalInfoField: 'bio'
      }
    ]);

    console.log(`Created ${questions.length} questions`);

    // Create the registration questionnaire
    const questionnaire = await Questionnaire.create({
      title: 'Complétez votre profil',
      description: 'Ces informations nous aideront à personnaliser votre expérience sur Mahdia Blue & Green.',
      questions: questions.map(q => q._id),
      isActive: true,
      isDeleted: false,
      isRegistrationQuestionnaire: true
    });

    console.log('Registration questionnaire created successfully!');
    console.log(`Questionnaire ID: ${questionnaire._id}`);
    console.log(`Title: ${questionnaire.title}`);
    console.log(`Questions: ${questions.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding questionnaire:', error);
    process.exit(1);
  }
};

seedRegistrationQuestionnaire();
