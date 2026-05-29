const User = require("../models/User");

exports.getPendingUsers = async (req, res) => {
  try {
    const pendingUsers = await User.find({
      role: { $in: ["doctor", "hospitalAdmin"] },
      isApproved: false,
    }).select("-password -refreshToken");

    res.status(200).json({
      success: true,
      count: pendingUsers.length,
      users: pendingUsers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.approveUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!["doctor", "hospitalAdmin"].includes(user.role)) {
      return res.status(400).json({
        success: false,
        message: "Only doctor or hospital admin can be approved",
      });
    }

    user.isApproved = true;
    await user.save();

    res.status(200).json({
      success: true,
      message: `${user.role} approved successfully`,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isApproved: user.isApproved,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.rejectUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!["doctor", "hospitalAdmin"].includes(user.role)) {
      return res.status(400).json({
        success: false,
        message: "Only doctor or hospital admin can be rejected",
      });
    }

    await User.findByIdAndDelete(userId);

    res.status(200).json({
      success: true,
      message: `${user.role} rejected and removed successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getApprovedUsers = async (req, res) => {
  try {
    const users = await User.find({
      role: { $in: ["doctor", "hospitalAdmin"] },
      isApproved: true,
    }).select("-password -refreshToken");

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.blockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role === "superAdmin") {
      return res.status(403).json({
        success: false,
        message: "Super admin cannot be blocked",
      });
    }

    user.isBlocked = true;
    await user.save();

    res.status(200).json({
      success: true,
      message: "User blocked successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.unblockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.isBlocked = false;
    await user.save();

    res.status(200).json({
      success: true,
      message: "User unblocked successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role === "superAdmin") {
      return res.status(403).json({
        success: false,
        message: "Super admin cannot be deleted",
      });
    }

    await User.findByIdAndDelete(userId);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: "patient" });

    const totalDoctors = await User.countDocuments({
      role: "doctor",
      isApproved: true,
    });

    const totalHospitals = await User.countDocuments({
      role: "hospitalAdmin",
      isApproved: true,
    });

    const pendingApprovals = await User.countDocuments({
      role: { $in: ["doctor", "hospitalAdmin"] },
      isApproved: false,
    });

    const blockedUsers = await User.countDocuments({
      isBlocked: true,
    });

    const approvedUsers = await User.countDocuments({
      role: { $in: ["doctor", "hospitalAdmin"] },
      isApproved: true,
    });

    const totalUsers = await User.countDocuments();

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        totalPatients,
        totalDoctors,
        totalHospitals,
        pendingApprovals,
        blockedUsers,
        approvedUsers,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getRecentActivity = async (req, res) => {
  try {
    const latestUsers = await User.find({
      role: { $in: ["doctor", "hospitalAdmin", "patient"] },
    })
      .select("fullName email role isApproved isBlocked createdAt updatedAt")
      .sort({ updatedAt: -1 })
      .limit(8);

    const activities = latestUsers.map((user) => {
      let type = "registered";
      let message = `${user.fullName} registered as ${user.role}`;

      if (user.isBlocked) {
        type = "blocked";
        message = `${user.fullName} is currently blocked`;
      } else if (
        ["doctor", "hospitalAdmin"].includes(user.role) &&
        user.isApproved
      ) {
        type = "approved";
        message = `${user.fullName} approved as ${user.role}`;
      } else if (
        ["doctor", "hospitalAdmin"].includes(user.role) &&
        !user.isApproved
      ) {
        type = "pending";
        message = `${user.fullName} is waiting for approval`;
      }

      return {
        id: user._id,
        type,
        message,
        role: user.role,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
