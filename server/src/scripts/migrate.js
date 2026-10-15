const fs = require('fs');
const path = require('path');
const db = require('../config/database');

const runMigrations = async () => {
  console.log('--- Starting IT-Shop Database Migrations ---');
  try {
    const migrationsDir = path.join(__dirname, '../../migrations');
    
    // 1. Run 001_create_tables.sql
    console.log('[Migration] Running 001_create_tables.sql...');
    const createTablesSql = fs.readFileSync(path.join(migrationsDir, '001_create_tables.sql'), 'utf-8');
    await db.query(createTablesSql);
    console.log('[Migration] Tables and indexes created successfully.');

    // 2. Run 002_seed_data.sql
    console.log('[Migration] Running 002_seed_data.sql...');
    const seedDataSql = fs.readFileSync(path.join(migrationsDir, '002_seed_data.sql'), 'utf-8');
    await db.query(seedDataSql);
    console.log('[Migration] Seed data inserted successfully.');

    console.log('--- All Migrations and Seed Data Completed Successfully! ---');
    process.exit(0);
  } catch (error) {
    console.error('[Migration Error]:', error);
    process.exit(1);
  }
};

runMigrations();
