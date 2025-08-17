const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding SuperAdmin...");

  const hashedPassword = await bcrypt.hash("superadmin123", 10);

  await prisma.superAdmin.upsert({
    where: { email: "super@admin.com" },
    update: {},
    create: {
      name: "Global Super Admin",
      email: "super@admin.com",
      password: hashedPassword
    }
  });

  console.log("✅ SuperAdmin created: super@admin.com / superadmin123");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
