import { PrismaClient } from '@prisma/client';

// ── Prisma Client Singleton ───────────────────
// Prevents multiple PrismaClient instances during
// hot-reloading in development.

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma: PrismaClient =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
