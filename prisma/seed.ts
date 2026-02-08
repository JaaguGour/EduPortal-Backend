// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});
async function main() {
  // Permissions
  await prisma.permission.createMany({
    data: [
      { name: 'CAN_ADD_STUDENT' },
      { name: 'CAN_DELETE_STUDENT' },
      { name: 'CAN_VIEW_REPORT' },
      { name: 'CAN_CREATE_TEACHER' },
    ],
    skipDuplicates: true,
  });

  // Roles
  await prisma.role.createMany({
    data: [
      {
        name: 'ADMIN',
        permissions: [1, 2, 3, 4],
      },
      {
        name: 'TEACHER',
        permissions: [1, 3],
      },
      {
        name: 'STUDENT',
        permissions: [3],
      },
    ],
    skipDuplicates: true,
  });

  // Admin user
  await prisma.user.createMany({
    data: [
      {
        email: 'admin@test.com',
        user_name: 'admin',
        password: 'admin123',
        roleId: 1,
      },
      {
        email: 'teacher@test.com',
        user_name: 'teacher',
        password: 'teacher123',
        roleId: 2,
      },
      {
        email: 'student@test.com',
        user_name: 'student',
        password: 'student123',
        roleId: 2,
      },
    ],
  });
}

main()
  .then(() => console.log('🌱 Database seeded'))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
