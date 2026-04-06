import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function ensureDemoUser() {
  const email = (process.env.DEMO_USER_EMAIL || 'student@example.com').toLowerCase();
  const password = process.env.DEMO_USER_PASSWORD || 'Password123!';
  const verificationCode = process.env.DEMO_VERIFICATION_CODE || '123456';
  const displayName = 'Demo Student';

  const passwordHash = await bcrypt.hash(password, 10);
  const verificationCodeHash = await bcrypt.hash(verificationCode, 10);

  await User.findOneAndUpdate(
    { email },
    {
      $set: {
        email,
        displayName,
        passwordHash,
        verificationCodeHash,
        role: 'student',
      },
    },
    { upsert: true, new: true }
  );
}
