import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding the database...');

  // Create Users
  const user1 = await prisma.user.upsert({
    where: { studentId: 'S1001' },
    update: {},
    create: {
      name: 'Alice Johnson',
      studentId: 'S1001',
      role: 'LEAD',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { studentId: 'S1002' },
    update: {},
    create: {
      name: 'Bob Smith',
      studentId: 'S1002',
      role: 'MEMBER',
    },
  });

  const user3 = await prisma.user.upsert({
    where: { studentId: 'S1003' },
    update: {},
    create: {
      name: 'Charlie Davis',
      studentId: 'S1003',
      role: 'MEMBER',
    },
  });

  // Create Sessions
  const session1 = await prisma.session.create({
    data: {
      title: 'Intro to React Workshop',
      type: 'Workshop',
      description: 'Learn the basics of React, components, and state.',
      date: new Date('2026-06-01T10:00:00Z'),
      location: 'Room 101',
      duration: 120,
    },
  });

  const session2 = await prisma.session.create({
    data: {
      title: 'AI Ethics Seminar',
      type: 'Seminar',
      description: 'Discussing the ethical implications of modern AI.',
      date: new Date('2026-06-15T14:00:00Z'),
      location: 'Main Hall',
      duration: 90,
    },
  });

  const session3 = await prisma.session.create({
    data: {
      title: 'Hackathon Kickoff',
      type: 'Hackathon',
      description: 'Start of the 48-hour coding marathon.',
      date: new Date('2026-07-01T18:00:00Z'),
      location: 'Innovation Lab',
      duration: 60,
    },
  });

  // Create Attendances
  await prisma.attendance.createMany({
    data: [
      { userId: user1.id, sessionId: session1.id },
      { userId: user2.id, sessionId: session1.id },
      { userId: user1.id, sessionId: session2.id },
      { userId: user3.id, sessionId: session2.id },
    ],
    skipDuplicates: true,
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
