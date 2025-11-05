const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  let connection;
  
  try {
    console.log('🔌 Connecting to MySQL...');
    
    // Connect without database first
    connection = await mysql.createConnection({
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT || '3306'),
      user: process.env.DATABASE_USER || 'root',
      password: process.env.DATABASE_PASSWORD || '',
    });

    console.log('✅ Connected to MySQL');

    // Create database
    console.log('📦 Creating database...');
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DATABASE_NAME || 'jarem_db'} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log('✅ Database created');

    // Close connection
    await connection.end();

    // Connect to the new database
    console.log('🔌 Connecting to database...');
    connection = await mysql.createConnection({
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT || '3306'),
      user: process.env.DATABASE_USER || 'root',
      password: process.env.DATABASE_PASSWORD || '',
      database: process.env.DATABASE_NAME || 'jarem_db',
    });

    // Read and execute schema
    console.log('📋 Importing schema...');
    const schemaPath = path.join(__dirname, 'database', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Remove USE statement and split by semicolon
    let statements = schema
      .replace(/USE\s+[^;]+;/gi, '') // Remove USE statements
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && !s.toLowerCase().startsWith('create database'));

    // Execute each statement
    for (const statement of statements) {
      if (statement.trim() && statement.length > 10) {
        try {
          await connection.query(statement);
        } catch (err) {
          // Ignore errors for existing tables
          if (!err.message.includes('already exists') && !err.message.includes('Duplicate')) {
            console.warn(`Warning: ${err.message.substring(0, 100)}`);
          }
        }
      }
    }

    console.log('✅ Schema imported successfully');
    await connection.end();

    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📝 Next step: Run "npm run seed" to populate data');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Make sure MySQL/XAMPP is running!');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Check your database credentials in .env file');
    }
    process.exit(1);
  }
}

setupDatabase();

