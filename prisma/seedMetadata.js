// prisma/seed.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Metadata...");

  await prisma.metadataModule.create({
    data: {
      name: "Patient Monitoring",
      key: "patient_monitoring",
      subModules: {
        create: [
          {
            name: "Vitals",
            key: "vitals",
            features: {
              create: [
                {
                  name: "Heart Rate",
                  key: "heart_rate",
                  permissions: {
                    create: [
                      { name: "View Heart Rate", key: "view_heart_rate" },
                      { name: "Edit Heart Rate", key: "edit_heart_rate" }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log("✅ Metadata Seeded");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
