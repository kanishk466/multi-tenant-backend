const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create clinic
exports.createClinic = async (req, res) => {
  try {
    const { name, email, phone, address, timezone } = req.body;
    const superAdminId = req.user.id; // from auth middleware

    const clinic = await prisma.clinic.create({
      data: {
        name,
        email,
        phone,
        address,
        timezone,
        createdBy: superAdminId
      }
    });

    res.status(201).json({ message: 'Clinic created successfully', clinic });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating clinic' });
  }
};

// Get all clinics
exports.getClinics = async (req, res) => {
  try {
    const clinics = await prisma.clinic.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(clinics);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching clinics' });
  }
};

// Get clinic by ID
exports.getClinicById = async (req, res) => {
  try {
    const clinic = await prisma.clinic.findUnique({
      where: { id: req.params.id }
    });
    if (!clinic) return res.status(404).json({ message: 'Clinic not found' });
    res.json(clinic);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching clinic' });
  }
};

// Update clinic
exports.updateClinic = async (req, res) => {
  try {
    const clinic = await prisma.clinic.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json({ message: 'Clinic updated successfully', clinic });
  } catch (error) {
    res.status(500).json({ message: 'Error updating clinic' });
  }
};

// Delete clinic
exports.deleteClinic = async (req, res) => {
  try {
    await prisma.clinic.delete({
      where: { id: req.params.id }
    });
    res.json({ message: 'Clinic deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting clinic' });
  }
};
