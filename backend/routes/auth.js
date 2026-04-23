const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../model/User");
const { requireAuth, requireRole } = require("../middleware/auth");

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const user = new User({
      username: req.body.username,
      email: req.body.email,
      role: req.body.role === "admin" ? "admin" : "trader",
    });

    await User.register(user, req.body.password);

    req.login(user, (loginErr) => {
      if (loginErr) {
        return res.status(500).json({ message: "Signup succeeded, login failed" });
      }

      return res.status(201).json({
        message: "Signup successful",
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      });
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// LOGIN
router.post(
  "/login",
  passport.authenticate("local"),
  (req, res) => {
    res.json({
      message: "Login successful",
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
      },
    });
  }
);

// LOGOUT
router.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      return res.json({ message: "Logout successful" });
    });
  });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

router.get("/users", requireRole("admin"), async (req, res) => {
  const users = await User.find({}, "username email role");
  res.json(users);
});

module.exports = router;
