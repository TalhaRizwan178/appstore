const { Sequelize } = require('sequelize');
require('dotenv').config();

// First connect without specifying database to create it if it doesn't exist
const createDatabaseIfNotExists = async () => {
  const tempSequelize = new Sequelize(
    '', // No database specified
    process.env.MYSQL_USER,
    process.env.MYSQL_PASSWORD,
    {
      host: process.env.MYSQL_HOST,
      port: process.env.MYSQL_PORT,
      dialect: 'mysql',
      logging: false
    }
  );

  try {
    await tempSequelize.authenticate();
    console.log('✅ Connected to MySQL server successfully.');
    
    // Create database if it doesn't exist
    await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.MYSQL_DB}\`;`);
    console.log(`✅ Database '${process.env.MYSQL_DB}' is ready.`);
    
    await tempSequelize.close();
  } catch (error) {
    console.error('❌ Error creating database:', error);
    throw error;
  }
};

// Main sequelize instance for the application
const sequelize = new Sequelize(
  process.env.MYSQL_DB,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST,
    port: process.env.MYSQL_PORT,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    }
  }
);

// Test the connection
const testConnection = async () => {
  try {
    // First create database if it doesn't exist
    await createDatabaseIfNotExists();
    
    // Then test connection to the specific database
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    throw error;
  }
};

module.exports = { sequelize, testConnection };
