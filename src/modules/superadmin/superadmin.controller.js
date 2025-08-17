const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 1️⃣ Login SuperAdmin
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const admin = await prisma.superAdmin.findUnique({ where: { email } });
  if (!admin) return res.status(404).json({ message: "SuperAdmin not found" });

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { superAdminId: admin.id, role: "SuperAdmin" },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  res.json({ token });
};

// 2️⃣ Create Clinic
exports.createClinic = async (req, res) => {
  const { name, slug, country, timezone } = req.body;
  const clinic = await prisma.clinic.create({
    data: {
      name,
      slug,
      country,
      timezone,
      createdBy: req.superAdminId
    }
  });
  res.json(clinic);
};

// 3️⃣ Assign Modules to Clinic
exports.assignModules = async (req, res) => {
  const { clinicId, moduleIds } = req.body;

  const assigned = await prisma.$transaction(
    moduleIds.map(moduleId =>
      prisma.clinicModule.upsert({
        where: { clinicId_moduleId: { clinicId, moduleId } },
        update: {},
        create: {
          clinicId,
          moduleId,
          assignedBy: req.superAdminId
        }
      })
    )
  );

  res.json({ assigned });
};


// controllers/module.controller.js

// exports.assignModules = async (req, res) => {
//   try {
//     const { clinicId, modules } = req.body;
//     // modules: [{ moduleId: '...', metadataIds: ['...', '...'] }]

//     const assignedModules = await Promise.all(
//       modules.map(async (mod) => {
//         return prisma.moduleMetadataMap.createMany({
//           data: mod.metadataIds.map(metaId => ({
//             moduleId: mod.moduleId,
//             metadataId: metaId
//           })),
//         });
//       })
//     );

//     res.status(200).json({
//       message: "Modules with metadata assigned successfully",
//       assignedModules
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error assigning modules", error });
//   }
// };


// 4️⃣ Onboard First Clinic Admin
exports.createClinicAdmin = async (req, res) => {
  const { clinicId, name, email, password } = req.body;

  const role = await prisma.clinicRole.create({
    data: {
      clinicId,
      name: "Clinic Admin",
      description: "Default clinic admin role"
    }
  });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      clinicId,
      roleId: role.id,
      name,
      email,
      password: hashedPassword
    }
  });

  res.json({ role, user });
};




// controllers/module.controller.js

exports.getModulesWithMetadata = async (req, res) => {
  try {
    const modules = await prisma.module.findMany({
      include: {
        subModules: {
          include: {
            features: true
          }
        },
        moduleMetadataMap: {
          include: {
            metadataModule: true
          }
        }
      }
    });

    res.status(200).json({
      message: "Modules with metadata fetched successfully",
      data: modules
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching modules with metadata", error });
  }
};



// Create Global Module
exports.createModule = async (req, res) => {
  try {
    const { name, description, parentId, route, feature } = req.body;

    // Determine level automatically
    let level = 1;
    if (parentId) {
      const parent = await prisma.module.findUnique({ where: { id: parentId } });
      if (!parent) return res.status(404).json({ message: "Parent module not found" });
      level = parent.level + 1;
      if (level > 4) return res.status(400).json({ message: "Modules cannot exceed Level 4" });
    }

    const module = await prisma.module.create({
      data: { name, description, parentId: parentId || null, route, feature, level }
    });

    res.status(201).json(module);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create module" });
  }
};


exports.getModulesHierarchy = async (req, res) => {
  try {
    const modules = await prisma.module.findMany({ orderBy: { level: 'asc' } });

    function buildTree(parentId = null) {
      return modules
        .filter(m => m.parentId === parentId)
        .map(m => ({
          id: m.id,
          name: m.name,
          description: m.description,
          level: m.level,
          route: m.route,
          feature: m.feature,
          children: buildTree(m.id)
        }));
    }

    res.json(buildTree(null));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch modules" });
  }
};


exports.updateModule = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, route, feature } = req.body;

    const module = await prisma.module.update({
      where: { id },
      data: { name, description, route, feature }
    });

    res.json(module);
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "Module not found" });
    }
    res.status(500).json({ message: "Failed to update module" });
  }
};


exports.deleteModule = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.module.delete({ where: { id } });
    res.json({ message: "Module deleted successfully" });
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "Module not found" });
    }
    res.status(500).json({ message: "Failed to delete module" });
  }
};
