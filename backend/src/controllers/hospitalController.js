const Hospital = require("../models/Hospital");
const User = require("../models/User");

exports.createHospitalProfile = async (req, res) => {
  try {
    const adminId = req.user._id;

    const user = await User.findById(adminId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "hospitalAdmin") {
      return res.status(403).json({
        success: false,
        message: "Only hospital admins can create hospital profile",
      });
    }

    if (!user.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Your hospital admin account is not approved yet",
      });
    }

    const existingHospital = await Hospital.findOne({ admin: adminId });

    if (existingHospital) {
      return res.status(400).json({
        success: false,
        message: "Hospital profile already exists",
      });
    }

    const hospital = await Hospital.create({
      admin: adminId,
      ...req.body,
    });

    const populatedHospital = await Hospital.findById(hospital._id).populate(
      "admin",
      "fullName email phone role isApproved isBlocked",
    );

    res.status(201).json({
      success: true,
      message: "Hospital profile created successfully",
      hospital: populatedHospital,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyHospitalProfile = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ admin: req.user._id }).populate(
      "admin",
      "fullName email phone role isApproved isBlocked",
    );

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital profile not found",
      });
    }

    res.status(200).json({
      success: true,
      hospital,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateHospitalProfile = async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ admin: req.user._id });

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital profile not found",
      });
    }

    const allowedFields = [
      "name",
      "registrationNumber",
      "hospitalType",
      "description",
      "address",
      "city",
      "state",
      "pincode",
      "contactNumber",
      "emergencyNumber",
      "email",
      "website",
      "profileImage",
      "services",
      "facilities",
      "totalBeds",
      "availableBeds",
      "icuBeds",
      "availableIcuBeds",
      "emergencyAvailable",
      "ambulanceAvailable",
      "open24x7",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        hospital[field] = req.body[field];
      }
    });

    await hospital.save();

    const updatedHospital = await Hospital.findById(hospital._id).populate(
      "admin",
      "fullName email phone role isApproved isBlocked",
    );

    res.status(200).json({
      success: true,
      message: "Hospital profile updated successfully",
      hospital: updatedHospital,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllHospitals = async (req, res) => {
  try {
    const { city, state, emergency, search } = req.query;

    const filter = {};

    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }

    if (state) {
      filter.state = { $regex: state, $options: "i" };
    }

    if (emergency === "true") {
      filter.emergencyAvailable = true;
    }

    let hospitals = await Hospital.find(filter)
      .populate("admin", "fullName email phone role isApproved isBlocked")
      .sort({ createdAt: -1 });

    hospitals = hospitals.filter(
      (hospital) =>
        hospital.admin &&
        hospital.admin.isApproved === true &&
        hospital.admin.isBlocked !== true,
    );

    if (search) {
      const keyword = search.toLowerCase();

      hospitals = hospitals.filter((hospital) => {
        const name = hospital.name.toLowerCase();
        const cityName = hospital.city.toLowerCase();
        const services = hospital.services.join(" ").toLowerCase();

        return (
          name.includes(keyword) ||
          cityName.includes(keyword) ||
          services.includes(keyword)
        );
      });
    }

    res.status(200).json({
      success: true,
      count: hospitals.length,
      hospitals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSingleHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id).populate(
      "admin",
      "fullName email phone role isApproved isBlocked",
    );

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found",
      });
    }

    if (!hospital.admin.isApproved || hospital.admin.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Hospital profile is not available",
      });
    }

    res.status(200).json({
      success: true,
      hospital,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
