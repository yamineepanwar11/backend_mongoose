const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../Model/userModel");

// ========== Registration ==========
const registration = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.send({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ userName, email, password: hashedPassword });

    res.send({ message: "User registered successfully" });
  } catch (err) {
    res.send({ message: "Server error", error: err.message });
  }
};

// ========== Login ==========
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.send({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" } // token valid for 1 day
    );

    res.send({
      message: "Login successful",
      token, // return the token
      user: { userName: user.userName, email: user.email }
    });
  } catch (err) {
    res.send({ message: "Server error", error: err.message });
  }
};

module.exports = { registration, login };
