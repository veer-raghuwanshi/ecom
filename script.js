// script.js
const path = require('path');
const fs = require('fs');
const { writeFile } = require('fs');
require('dotenv').config();

// use yargs the recommended way so argv is always available
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const argv = yargs(hideBin(process.argv)).argv;

const environment = argv.environment || process.env.NODE_ENV || 'dev';

// Use path.join so it works on Windows and Unix
const userConfigDir = path.join(__dirname, 'user-service', 'config');

if (!fs.existsSync(userConfigDir)) {
  fs.mkdirSync(userConfigDir, { recursive: true });
}

// USER-SERVICE minimal config (keep only fields you need)
const userServiceConfiguration = {
  NODE_ENV: process.env.USER_NODE_ENV || process.env.NODE_ENV || 'development',
  DOMAIN: process.env.DOMAIN,
  DOMAIN_PREFIX: process.env.USER_DOMAIN_PREFIX,
  STAGE: process.env.USER_STAGE,
  SERVICE: process.env.DEV_USER_SERVICE,
  ENVIRONMENT: environment,
  [environment]: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE_USER_SERVICE,
    host: process.env.HOST,
    dialect: process.env.DIALECT,
    NEW_USER_WALLET_POINTS:process.env.NEW_USER_WALLET_POINTS
  },
};

const userConfigPath = path.join(userConfigDir, 'config.json');
writeFile(userConfigPath, JSON.stringify(userServiceConfiguration, null, 2), (err) => {
  if (err) {
    console.error('Failed to write user config:', err);
    process.exitCode = 1;
  } else {
    console.log(`Wrote user config to: ${userConfigPath}`);
  }
});

// Firebase config
const firebaseServiceConfig = {
  type: process.env.TYPE,
  project_id: process.env.PROJECT_ID,
  private_key_id: process.env.PRIVATE_KEY_ID,
  private_key: process.env.PRIVATE_KEY,
  client_email: process.env.CLIENT_EMAIL,
  client_id: process.env.CLIENT_ID,
  auth_uri: process.env.AUTH_URI,
  token_uri: process.env.TOKEN_URI,
  auth_provider_x509_cert_url: process.env.AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.CLIENT_X509_CERT_URL,
  universe_domain: process.env.UNIVERSE_DOMAIN,
};

const firebaseConfigPath = path.join(userConfigDir, 'firebase-config.json');
writeFile(firebaseConfigPath, JSON.stringify(firebaseServiceConfig, null, 2), (err) => {
  if (err) {
    console.error('Failed to write firebase config:', err);
    process.exitCode = 1;
  } else {
    console.log(`Wrote firebase config to: ${firebaseConfigPath}`);
  }
});

console.log('Script finished. environment =', environment);
