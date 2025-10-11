const User = require("../models/user");
const bcrypt = require("bcrypt");
const customError = require("../utils/customError");
const jsonwebtoken = require("jsonwebtoken");
const ImageKit = require("imagekit")
const { promisify } = require("util");
const jwtSign = promisify(jsonwebtoken.sign);

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const getUserById =  async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const signUp = async (req, res) => {
  try {
    const { username, email, password, confirmPassword, role } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const hashedPassword = await bcrypt.hash(password, +process.env.SALT_ROUNDS);

    const newUser = new User({ username, email, password: hashedPassword, role });
    await newUser.save();

    const userWithoutPassword = newUser.toObject();
    delete userWithoutPassword.password;

    res.status(201).json({ 
        status: "success",
        message: "User created successfully",
        user: userWithoutPassword 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const updateUserById =  async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const { username, email, password, role, isActive } = req.body;
    user.username = username || user.username;
    user.email = email || user.email;
    user.password = password || user.password;
    user.role = role || user.role;
    user.isActive = isActive !== undefined ? isActive : user.isActive;
    const updatedUser = await user.save();
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

const deleteUserById =  async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const login = async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  if (!user) {
    throw new customError("Invalid credentials", 401);
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new customError("Invalid credentials", 401);
  }
  
  const payload = { id: user._id, role: user.role, email: user.email };
  const token = await jwtSign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.status(200).json({
    status: "success",
    message: "Login successful",
    data: { token },
  });
};

const uploadProfilePicture = async (req, res) => {
  const { file } = req;

  const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGE_KIT_URL_ENDPOINT
  });

  const { url } = await imagekit.upload({
    file: file.buffer,
    fileName: file.originalname
  });
  
  res.status(200).json({
    status: "success",
    message: "Profile picture uploaded successfully",
    data: { url },
  });
};

module.exports = {
  getUsers,
  getUserById,
  signUp,
  updateUserById,
  deleteUserById,
  login,
  uploadProfilePicture
};