// ============================================
// SEED SCRIPT
// Run with: npm run seed
// Inserts 1 user per role with password "Test@123" (bcrypt hashed)
// ============================================

const bcrypt = require('bcryptjs');
const db = require('./config/db');

const PASSWORD = 'Test@123';

const users = [
  { name: 'Rahul Sharma', email: 'customer@test.com', phone: '9876543210', role: 'customer', status: 'active' },
  { name: 'Suresh Patil', email: 'owner@test.com',    phone: '9876543211', role: 'owner',    status: 'active' },
  { name: 'Admin User',   email: 'admin@test.com',    phone: '9876543212', role: 'admin',    status: 'active' }
];

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash(PASSWORD, 10);

    for (const user of users) {
      // Avoid duplicate inserts if seed is run multiple times
      const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [user.email]);

      if (existing.length > 0) {
        console.log(`Skipped (already exists): ${user.email}`);
        continue;
      }

      await db.query(
        'INSERT INTO users (name, email, phone, password, role, status) VALUES (?, ?, ?, ?, ?, ?)',
        [user.name, user.email, user.phone, hashedPassword, user.role, user.status]
      );
      console.log(`Inserted: ${user.email} (${user.role})`);
    }

    console.log('\nSeeding complete!');
    console.log('Login credentials for all users -> password: Test@123');
    console.log('  customer@test.com');
    console.log('  owner@test.com');
    console.log('  admin@test.com');
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    process.exit();
  }
}

seed();
