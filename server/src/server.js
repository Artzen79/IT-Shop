require('dotenv').config();
const app = require('./app');
const db = require('./config/database');

const PORT = parseInt(process.env.PORT || '5000', 10);

const startServer = async () => {
  try {
    // Verify PostgreSQL connection
    const res = await db.query('SELECT NOW() AS current_time');
    console.log(`[Database] PostgreSQL connected successfully at ${res.rows[0].current_time}`);

    const server = app.listen(PORT, () => {
      console.log(`=================================================`);
      console.log(`  IT-Shop API Server running on port ${PORT}`);
      console.log(`  Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`  API Base URL: http://localhost:${PORT}/api`);
      console.log(`  Frontend CORS Origin: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
      console.log(`=================================================`);
    });

    // Graceful shutdown
    const handleShutdown = async (signal) => {
      console.log(`\nReceived ${signal}. Gracefully shutting down...`);
      server.close(async () => {
        console.log('HTTP server closed.');
        try {
          await db.pool.end();
          console.log('Database pool connections closed.');
          process.exit(0);
        } catch (err) {
          console.error('Error during pool shutdown', err);
          process.exit(1);
        }
      });
    };

    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
    process.on('SIGINT', () => handleShutdown('SIGINT'));
  } catch (error) {
    console.error('[Database] Connection failed:', error.message);
    console.error('Please make sure PostgreSQL is running and credentials in .env are correct.');
    process.exit(1);
  }
};

startServer();
