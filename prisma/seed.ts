import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

// ── Database Seed Script ──────────────────────

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...\n');

  // ── Create Admin User ───────────────────────

  const adminPassword = await bcrypt.hash('Admin@123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@ctec.org' },
    update: {},
    create: {
      email: 'admin@ctec.org',
      password: adminPassword,
      name: 'CTEC Admin',
      role: Role.ADMIN,
    },
  });

  console.log('✅ Admin user created:');
  console.log(`   Email    : ${admin.email}`);
  console.log(`   Password : Admin@123`);
  console.log(`   Role     : ${admin.role}\n`);

  // ── Create Sample Member User ───────────────

  const memberPassword = await bcrypt.hash('Member@123', 12);

  const member = await prisma.user.upsert({
    where: { email: 'member@ctec.org' },
    update: {},
    create: {
      email: 'member@ctec.org',
      password: memberPassword,
      name: 'CTEC Member',
      role: Role.MEMBER,
    },
  });

  console.log('✅ Member user created:');
  console.log(`   Email    : ${member.email}`);
  console.log(`   Password : Member@123`);
  console.log(`   Role     : ${member.role}\n`);

  // ── Create Sample Members ───────────────────

  const sampleMembers = [
    {
      name: 'Rahul Sharma',
      phoneNumber: '+91-9876543210',
      whatsappNumber: '+91-9876543210',
      jobLocation: 'Bangalore, Karnataka',
      permanentLocation: 'Chennai, Tamil Nadu',
      livingLocation: 'Bangalore, Karnataka',
      batch: 2020,
      industryName: 'Information Technology',
      jobPosition: 'Senior Software Engineer',
      createdById: admin.id,
    },
    {
      name: 'Priya Nair',
      phoneNumber: '+91-9123456789',
      whatsappNumber: '+91-9123456789',
      jobLocation: 'Kochi, Kerala',
      permanentLocation: 'Thrissur, Kerala',
      livingLocation: 'Kochi, Kerala',
      batch: 2018,
      industryName: 'Healthcare',
      jobPosition: 'Medical Officer',
      createdById: admin.id,
    },
    {
      name: 'Anil Kumar',
      phoneNumber: '+91-9988776655',
      whatsappNumber: null,
      jobLocation: 'Dubai, UAE',
      permanentLocation: 'Trivandrum, Kerala',
      livingLocation: 'Dubai, UAE',
      batch: 2015,
      industryName: 'Construction',
      jobPosition: 'Project Manager',
      createdById: admin.id,
    },
  ];

  for (const memberData of sampleMembers) {
    await prisma.member.create({ data: memberData });
    console.log(`✅ Sample member created: ${memberData.name}`);
  }

  console.log('\n🎉 Seeding completed successfully!');
}

main()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
