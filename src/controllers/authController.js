import jwt from 'jsonwebtoken';
import { createClient } from '@supabase/supabase-js';
import { logger } from '../utils/logger.js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export const signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (process.env.DEMO_MODE === 'true') {
      return res.status(201).json({ message: 'Demo signup successful' });
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) throw error;

    res.status(201).json({
      message: 'Signup successful',
      user: data.user
    });
  } catch (error) {
    logger.error('Signup error:', error);
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (process.env.DEMO_MODE === 'true') {
      const token = jwt.sign({ id: 'demo-user-id' }, process.env.JWT_SECRET);
      return res.json({ token });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    // Generate JWT token as backup
    const token = jwt.sign(
      { id: data.user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      token,
      user: data.user
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(401).json({ error: 'Invalid credentials' });
  }
};