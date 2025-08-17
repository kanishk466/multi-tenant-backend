const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding global modules...");

  // Helper to create module and return id
  async function createModule({ name, level, parentId = null, route = null, feature = null }) {
    const module = await prisma.module.create({
      data: { name, level, parentId, route, feature }
    });
    return module.id;
  }

  // Level 1
  const dashboardId = await createModule({ name: "Dashboard", level: 1, route: "/dashboard" });
  const patientsId  = await createModule({ name: "Patients", level: 1, route: "/patients" });

  // Level 2 under Patients
  const patientListId = await createModule({ name: "Patient List", level: 2, parentId: patientsId, route: "/patients/list" });
  const patientRecordsId = await createModule({ name: "Patient Records", level: 2, parentId: patientsId, route: "/patients/records" });

  // Level 3 under Patient List
  const viewPatientId = await createModule({ name: "View Patient", level: 3, parentId: patientListId, route: "/patients/view" });
  const createPatientId = await createModule({ name: "Create Patient", level: 3, parentId: patientListId, route: "/patients/create" });

  // Level 4 under Create Patient
  await createModule({ name: "Basic Info Form", level: 4, parentId: createPatientId, feature: "basic_info" });
  await createModule({ name: "Medical History Form", level: 4, parentId: createPatientId, feature: "medical_history" });

  // Another branch: Device Management
  const devicesId = await createModule({ name: "Device Management", level: 1, route: "/devices" });
  const assignDeviceId = await createModule({ name: "Assign Device", level: 2, parentId: devicesId, route: "/devices/assign" });
  await createModule({ name: "Assign Device Form", level: 3, parentId: assignDeviceId, feature: "assign_device_form" });

  console.log("✅ Modules seeded successfully!");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
