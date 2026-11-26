import agron2 from 'argon2';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';

export async function register({ name, email, password }) {
  const existingUser = await User.exists({ email });

  if(existingUser) {
    throw new AppError('Email already exists', 409);
  }

  const hashedPassword = await agron2.hash(password);
  const user = await User.create({ name, email, passwordHash: hashedPassword, role: 'candidate' });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  }
}