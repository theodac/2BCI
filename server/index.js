const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDatabase } = require('./config/database');
const animeRoutes = require('./routes/animeRoutes');

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || '0.0.0.0';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const MONGODB_DB = process.env.MONGODB_DB || 'anime-library';

async function bootstrap() {
  await connectDatabase({ uri: MONGODB_URI, dbName: MONGODB_DB, logger: console });

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/animes', animeRoutes);

  app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use((error, req, res, next) => {
    // eslint-disable-next-line no-console
    console.error(error);
    const status = error.statusCode || 500;
    res.status(status).json({
      message: error.message || 'Internal server error',
    });
  });

  app.listen(PORT, HOST, () => {
    // eslint-disable-next-line no-console
    console.log(`API server listening on http://${HOST}:${PORT}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', error);
  process.exit(1);
});
