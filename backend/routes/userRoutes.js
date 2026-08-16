const express = require("express");
const User = require("../models/User");

const router = express.Router();

// Add a new user
router.post("/", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format"
      });
    }

   
    const existingUser = await User.findOne({
  $or: [
    { email: email.toLowerCase() },
    { phone: phone }
  ]
});

    if (existingUser) {
  return res.status(409).json({
    success: false,
    message: "Duplicate data detected. Email or phone already exists."
  });
}

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone
    });

    res.status(201).json({
      success: true,
      message: "Unique data added successfully",
      user
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});


// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// Find duplicate users

// Find duplicate users
router.get("/duplicates", async (req, res) => {
  try {
    const duplicateEmails = await User.aggregate([
      {
        $group: {
          _id: "$email",
          count: { $sum: 1 },
          records: { $push: "$$ROOT" }
        }
      },
      {
        $match: {
          count: { $gt: 1 }
        }
      }
    ]);

    const duplicatePhones = await User.aggregate([
      {
        $group: {
          _id: "$phone",
          count: { $sum: 1 },
          records: { $push: "$$ROOT" }
        }
      },
      {
        $match: {
          count: { $gt: 1 }
        }
      }
    ]);

    const duplicates = [];

    duplicateEmails.forEach((group) => {
      duplicates.push({
        type: "email",
        value: group._id,
        count: group.count,
        records: group.records
      });
    });

    duplicatePhones.forEach((group) => {
      duplicates.push({
        type: "phone",
        value: group._id,
        count: group.count,
        records: group.records
      });
    });

    res.status(200).json({
      success: true,
      totalDuplicateGroups: duplicates.length,
      duplicates
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// Get dashboard statistics
router.get("/stats", async (req, res) => {
  try {
    // Total number of users
    const totalUsers = await User.countDocuments();

    // Find duplicate emails
    const duplicateEmails = await User.aggregate([
      {
        $group: {
          _id: "$email",
          count: { $sum: 1 }
        }
      },
      {
        $match: {
          count: { $gt: 1 }
        }
      }
    ]);

    // Find duplicate phones
    const duplicatePhones = await User.aggregate([
      {
        $group: {
          _id: "$phone",
          count: { $sum: 1 }
        }
      },
      {
        $match: {
          count: { $gt: 1 }
        }
      }
    ]);

    // Calculate redundant records
    let redundantRecords = 0;

    duplicateEmails.forEach((group) => {
      redundantRecords += group.count - 1;
    });

    duplicatePhones.forEach((group) => {
      redundantRecords += group.count - 1;
    });

    const duplicateGroups =
      duplicateEmails.length + duplicatePhones.length;

    res.status(200).json({
      success: true,
      totalRecords: totalUsers,
      duplicateGroups,
      redundantRecords,
      cleanRecords: totalUsers - redundantRecords
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});
  
// Resolve a duplicate by deleting the unwanted record
router.delete("/resolve/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "Record not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Redundant record removed successfully",
      deletedUser
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// Delete a user
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      user: deletedUser
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

module.exports = router;