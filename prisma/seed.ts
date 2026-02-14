import { PrismaClient } from '@prisma/client';

const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || 'file:./dev.db' }, {});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Add your seed data here
  // Example:
  // await prisma.user.create({
  //   data: {
  //     name: 'Alice',
  //     email: 'alice@example.com',
  //   },
  // });

  // Crear 3 usuarios de ejemplo
  await prisma.user.create({
    data: {
      name: 'Usuario Uno',
      email: 'user1@example.com',
      password: 'password1',
    },
  });

  await prisma.user.create({
    data: {
      name: 'Usuario Dos',
      email: 'user2@example.com',
      password: 'password2',
    },
  });

  await prisma.user.create({
    data: {
      name: 'Usuario Tres',
      email: 'user3@example.com',
      password: 'password3',
    },
  });

  console.log('Seeding completed.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });