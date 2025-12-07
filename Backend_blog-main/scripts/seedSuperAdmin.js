/**
 * Seed Script for SuperAdmin User
 * 
 * Creates a default superadmin account for the Mahdia Blue & Green platform
 * 
 * Run with: node scripts/seedSuperAdmin.js
 */

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const connectDB = require('../config/database');

// SuperAdmin credentials
const SUPERADMIN_DATA = {
  email: 'admin@mahdiabluegreen.com',
  username: 'superadmin',
  password: 'MahdiaAdmin2025!',
  role: 'superadmin',
  isActive: true,
  questionnaireCompleted: true
};

const seedSuperAdmin = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    console.log('🔍 Checking for existing superadmin...');
    
    // Check if superadmin already exists
    const existingSuperAdmin = await User.findOne({ 
      $or: [
        { email: SUPERADMIN_DATA.email },
        { username: SUPERADMIN_DATA.username },
        { role: 'superadmin' }
      ]
    });

    if (existingSuperAdmin) {
      console.log('⚠️  SuperAdmin already exists:');
      console.log(`   Email: ${existingSuperAdmin.email}`);
      console.log(`   Username: ${existingSuperAdmin.username}`);
      console.log(`   Role: ${existingSuperAdmin.role}`);
      
      // Ask if we should update the existing superadmin
      console.log('\n✅ Using existing superadmin account.');
      process.exit(0);
    }

    // Create new superadmin
    console.log('📝 Creating new superadmin account...');
    const superAdmin = await User.create(SUPERADMIN_DATA);

    console.log('\n✅ SuperAdmin account created successfully!');
    console.log('\n═══════════════════════════════════════');
    console.log('📧 SUPERADMIN CREDENTIALS');
    console.log('═══════════════════════════════════════');
    console.log(`Email:    ${SUPERADMIN_DATA.email}`);
    console.log(`Username: ${SUPERADMIN_DATA.username}`);
    console.log(`Password: ${SUPERADMIN_DATA.password}`);
    console.log(`Role:     ${SUPERADMIN_DATA.role}`);
    console.log('═══════════════════════════════════════');
    console.log('\n⚠️  IMPORTANT: Please save these credentials securely!');
    console.log('⚠️  Change the password after first login!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding superadmin:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedSuperAdmin();
