const mongoose = require('mongoose');

const DEFAULT_OPTIONS = {
  autoIndex: true,
};

async function connectDatabase({ uri, dbName, logger = console }) {
  if (!uri) {
    throw new Error('Missing MongoDB connection string. Provide it via MONGODB_URI or config.');
  }

  try {
    await mongoose.connect(uri, { ...DEFAULT_OPTIONS, dbName });
    logger.info(`Connected to MongoDB${dbName ? ` database ${dbName}` : ''}.`);
    return mongoose.connection;
  } catch (error) {
    logger.error('Unable to connect to MongoDB', error);
    throw error;
  }
}

module.exports = {
  connectDatabase,
};
