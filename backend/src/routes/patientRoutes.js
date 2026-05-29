const express = require("express");

const {
  createPatientProfile,
  getMyPatientProfile,
  updatePatientProfile,
  getEmergencyProfile,
} = require("../controllers/patientController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/profile",
  protect,
  authorizeRoles("patient"),
  createPatientProfile,
);

router.get(
  "/profile/me",
  protect,
  authorizeRoles("patient"),
  getMyPatientProfile,
);

router.patch(
  "/profile",
  protect,
  authorizeRoles("patient"),
  updatePatientProfile,
);

router.get("/emergency/:patientId", getEmergencyProfile);

module.exports = router;
