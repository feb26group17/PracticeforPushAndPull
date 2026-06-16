const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const router = express.Router();

// ============================================
// POST /api/auth/login
// Checks email + password, returns JWT + user info
// ============================================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // 2. Find user by email
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = rows[0];

    // 3. Check account status (for car owners pending admin approval)
    if (user.status === 'pending_admin') {
      return res.status(403).json({ message: 'Your account is pending admin approval' });
    }
    if (user.status === 'blocked') {
      return res.status(403).json({ message: 'Your account has been blocked. Contact support.' });
    }

    // 4. Compare password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 5. Create JWT token (contains id + role - keep payload small)
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 6. Send back user info (without password) + token
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// ============================================
// POST /api/auth/register
// Self-registration for customer or owner (role comes from request body)
// - customer -> status 'active' (can login immediately)
// - owner    -> status 'pending_admin' (needs admin approval before login)
// ============================================
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // 1. Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    // 2. Only allow self-registration as customer or owner (never admin)
    const allowedRoles = ['customer', 'owner'];
    const finalRole = allowedRoles.includes(role) ? role : 'customer';

    // 3. Check if email already exists
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // 4. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Owners need admin approval before they can log in; customers are active right away
    const status = finalRole === 'owner' ? 'pending_admin' : 'active';

    // 6. Insert new user
    const [result] = await db.query(
      'INSERT INTO users (name, email, phone, password, role, status) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, finalRole, status]
    );

    // 7. For owners (pending approval), don't log them in yet - just confirm registration
    if (finalRole === 'owner') {
      return res.status(201).json({
        message: 'Registration successful. Your account is pending admin approval.',
        user: {
          id: result.insertId,
          name,
          email,
          role: finalRole,
          status
        }
      });
    }

    // 8. Customers are logged in immediately - create JWT
    const token = jwt.sign(
      { id: result.insertId, role: finalRole },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: result.insertId,
        name,
        email,
        role: finalRole
      }
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

module.exports = router;
