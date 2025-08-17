const express = require('express');
const router = express.Router();
const clinicController = require('../controllers/clinic.controller');
const { verifySuperAdmin } = require('../../../middlewares/auth.middleware');

router.post('/', verifySuperAdmin, clinicController.createClinic);
router.get('/', verifySuperAdmin, clinicController.getClinics);
router.get('/:id', verifySuperAdmin, clinicController.getClinicById);
router.put('/:id', verifySuperAdmin, clinicController.updateClinic);
router.delete('/:id', verifySuperAdmin, clinicController.deleteClinic);

module.exports = router;
