const PatientProfile = require("../models/PatientProfile");
const User = require("../models/User");

const generatePatientId = () => {
  const year = new Date().getFullYear();
  const randomNumber = Math.floor(100000 + Math.random() * 900000);

  return `PAT-${year}-${randomNumber}`;
};

const checkProfileComplete = (profile) => {
  return Boolean(
    profile.age &&
    profile.gender &&
    profile.bloodGroup &&
    profile.emergencyContactName &&
    profile.emergencyContactNumber,
  );
};

exports.createPatientProfile = async (req, res) => {
  try {
    const patientId = req.user._id;

    const user = await User.findById(patientId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "patient") {
      return res.status(403).json({
        success: false,
        message: "Only patients can create patient profile",
      });
    }

    const existingProfile = await PatientProfile.findOne({
      patient: patientId,
    });

    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Patient profile already exists",
      });
    }

    let uniquePatientId = generatePatientId();

    const existingPatientId = await PatientProfile.findOne({
      patientId: uniquePatientId,
    });

    if (existingPatientId) {
      uniquePatientId = generatePatientId();
    }

    const profile = await PatientProfile.create({
      patient: patientId,
      patientId: uniquePatientId,
      ...req.body,
    });

    profile.isProfileComplete = checkProfileComplete(profile);
    await profile.save();

    const populatedProfile = await PatientProfile.findById(
      profile._id,
    ).populate("patient", "fullName email phone role");

    res.status(201).json({
      success: true,
      message: "Patient profile created successfully",
      profile: populatedProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyPatientProfile = async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({
      patient: req.user._id,
    }).populate("patient", "fullName email phone role");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updatePatientProfile = async (req, res) => {
  try {
    const profile = await PatientProfile.findOne({
      patient: req.user._id,
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Patient profile not found",
      });
    }

    const allowedFields = [
      "age",
      "gender",
      "bloodGroup",
      "height",
      "weight",
      "address",
      "city",
      "state",
      "pincode",
      "emergencyContactName",
      "emergencyContactNumber",
      "emergencyContactRelation",
      "medicalConditions",
      "allergies",
      "currentMedications",
      "pastSurgeries",
      "insuranceProvider",
      "insuranceNumber",
      "profileImage",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        profile[field] = req.body[field];
      }
    });

    profile.isProfileComplete = checkProfileComplete(profile);

    await profile.save();

    const updatedProfile = await PatientProfile.findById(profile._id).populate(
      "patient",
      "fullName email phone role",
    );

    res.status(200).json({
      success: true,
      message: "Patient profile updated successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getEmergencyProfile = async (req, res) => {
  try {
    const { patientId } = req.params;

    const profile = await PatientProfile.findOne({ patientId }).populate(
      "patient",
      "fullName phone",
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Emergency profile not found",
      });
    }

    res.status(200).json({
      success: true,
      emergencyProfile: {
        patientId: profile.patientId,
        fullName: profile.patient?.fullName,
        phone: profile.patient?.phone,
        age: profile.age,
        gender: profile.gender,
        bloodGroup: profile.bloodGroup,
        emergencyContactName: profile.emergencyContactName,
        emergencyContactNumber: profile.emergencyContactNumber,
        emergencyContactRelation: profile.emergencyContactRelation,
        medicalConditions: profile.medicalConditions,
        allergies: profile.allergies,
        currentMedications: profile.currentMedications,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
