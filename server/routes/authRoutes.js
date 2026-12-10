const express = require("express");

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", protect, (req, res) => {
    res.status(200).json({
        id: req.user._id,
        name: req.user.name,
        email: req.user.email
    });
});

module.exports = router;