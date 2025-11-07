import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/User.js"; // Mongoose model



// REGISTER USER
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are mandatory",
    });
  }

  try {
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists. Please choose a different email.",
      });
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
    },
    success: true,
    message: "User registered successfully",
   
    });
  } catch (err) {
    console.error("Registration error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are mandatory",
    });
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const userDetails = {
      username: user.name,
      userID: user._id,
      email: user.email,
    };

    const accessToken = jwt.sign(userDetails, process.env.JWT_SECRET, { expiresIn: "3h" });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: accessToken,
      user: userDetails,
    });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

// CURRENT USER (from middleware)
export const currentUser = (req, res) => {
  res.json(req.user);
};

// GET ALL USERS
export const allUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password"); // exclude password
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Failed to retrieve users." });
  }
};

// DELETE USER
export const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const result = await User.findByIdAndDelete(userId);

    if (!result) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json({ message: "User deleted successfully." });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user." });
  }
};

// GET LOGGED USER BY ID
export const getLoggedUser = async (req, res) => {
  const userId = req.params.id; // from route param (e.g. /loggeduser/:id)

  try {
    const user = await User.findById(userId).select("name email _id");
    console.log("user",user)

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Error fetching user:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


// UPDATE LOGGED USER
export const updateLoggedUser = async (req, res) => {
  const userId = req.params.id;
  const { name, email, password } = req.body;

  try {
    const updateData = { name, email };

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = hashedPassword;
    }

    await User.findByIdAndUpdate(userId, updateData);

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Error updating user:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
