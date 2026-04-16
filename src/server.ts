import app from './app';
import { env } from './config/env';
import prisma from './config/database';

// ── Server Entry Point ────────────────────────

const PORT = env.PORT;

async function bootstrap() {
  try {
    // Verify database connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    // Start the server
    app.listen(PORT, () => {
      console.log(`
╔══════════════════════════════════════════════╗
║                                              ║
║   🚀 CTEC Member Management API              ║
║                                              ║
║   Environment : ${env.NODE_ENV.padEnd(28)}║
║   Port        : ${String(PORT).padEnd(28)}║
║   API Base    : http://localhost:${PORT}/api/v1    ║
║   Health      : http://localhost:${PORT}/health    ║
║                                              ║
╚══════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// ── Graceful Shutdown ─────────────────────────

async function shutdown() {
  console.log('\n🔄 Shutting down gracefully...');
  await prisma.$disconnect();
  console.log('✅ Database disconnected');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// ── Start ─────────────────────────────────────

bootstrap();
