const express = require("express");
const router = express.Router();
const ctrl = require("./superadmin.controller");
const { verifySuperAdmin } = require("../../middlewares/auth.middleware");

// Auth
router.post("/login", ctrl.login);

// Protected
router.post("/v1/clinics", verifySuperAdmin, ctrl.createClinic);
router.post("/clinics/modules", verifySuperAdmin, ctrl.assignModules);
router.post("/clinics/admin", verifySuperAdmin, ctrl.createClinicAdmin);


// Modules CRUD
router.post("/modules", verifySuperAdmin, ctrl.createModule);
router.get("/modules", verifySuperAdmin, ctrl.getModulesHierarchy);
router.put("/modules/:id", verifySuperAdmin, ctrl.updateModule);
router.delete("/modules/:id", verifySuperAdmin, ctrl.deleteModule);

router.get('/metadata',verifySuperAdmin,ctrl.getModulesWithMetadata)


module.exports = router;
