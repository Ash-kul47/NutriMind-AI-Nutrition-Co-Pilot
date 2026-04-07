const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc Register user
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    
    // Validation
    if (!name || !email || !password) {
      res.status(400); throw new Error('Please add all fields');
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400); throw new Error('User already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const user = await User.create({ name, email, password: hashedPassword });
    if (user) {
      res.status(201).json({
        _id: user._id, name: user.name, email: user.email, token: generateToken(user._id)
      });
    } else {
      res.status(400); throw new Error('Invalid user data received');
    }
  } catch (error) { next(error); }
};

// @desc Login user
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id, name: user.name, email: user.email, token: generateToken(user._id)
      });
    } else {
      res.status(401); throw new Error('Invalid email or password');
    }
  } catch (error) { next(error); }
};

module.exports = { registerUser, loginUser };
