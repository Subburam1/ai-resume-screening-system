import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-me';

function buildToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.displayName,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export async function login(req, res) {
  try {
    const { email, password, code } = req.body;

    if (!email || !password || !code) {
      return res.status(400).json({ message: 'Email, password, and verification code are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials or verification code.' });
    }

    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    const codeValid = await bcrypt.compare(code, user.verificationCodeHash);

    if (!passwordValid || !codeValid) {
      return res.status(401).json({ message: 'Invalid credentials or verification code.' });
    }

    const token = buildToken(user);

    return res.status(200).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.displayName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Unable to complete login.' });
  }
}

export async function me(req, res) {
  return res.status(200).json({
    user: {
      id: req.user.sub,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
    },
  });
}
