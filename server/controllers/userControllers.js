import { generatetoken } from '../lib/utlis.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import cloudinary from '../lib/cloudinary.js';

// ── SIGNUP ───────────────────────────────────────────────────
export const signup = async (req, res) => {
  const { fullName, email, password, bio } = req.body;

  try {
    if (!fullName || !email || !password || !bio) {
      return res.json({ success: false, message: 'Missing details' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: 'Account already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      bio,
    });

    const token = generatetoken(newUser._id);

    return res.json({
      success: true,
      userData: newUser,
      token,
      message: 'Account created successfully',
    });
  } catch (error) {
    console.error(error.message);
    return res.json({ success: false, message: error.message });
  }
};

// ── LOGIN ────────────────────────────────────────────────────
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userData = await User.findOne({ email });
    if (!userData) {
      return res.json({ success: false, message: 'User not found' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, userData.password);
    if (!isPasswordCorrect) {
      return res.json({ success: false, message: 'Invalid password' });
    }

    const token = generatetoken(userData._id);

    return res.json({
      success: true,
      userData,
      token,
      message: 'Login successful',
    });
  } catch (error) {
    console.error(error.message);
    return res.json({ success: false, message: error.message });
  }
};

// ── UPDATE PROFILE ───────────────────────────────────────────
// FIX: removed multer (file upload) — client sends base64 string directly
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { fullName, bio, profilePic } = req.body;

    const updatedFields = {};
    if (fullName) updatedFields.fullName = fullName;
    if (bio !== undefined) updatedFields.bio = bio;

    // Only update profilePic when a new base64 image is provided.
    if (
      profilePic &&
      typeof profilePic === 'string' &&
      profilePic.startsWith('data:image')
    ) {
      const uploadResponse = await cloudinary.uploader.upload(profilePic, {
        folder: 'profile_pics',
        resource_type: 'image',
      });
      updatedFields.profilePic = uploadResponse.secure_url;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updatedFields, {
      new: true,
    }).select('-password');

    // FIX: always return success + user so ProfilePage can check res.success
    return res.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};
