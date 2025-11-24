const db = require('../config/db.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'sj38sjsn$2jd@Xx920!aQwZ!5pL';

// Register customer
exports.registerCustomer = (req, res) => {
  const { name, email, password, contact_no } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: 'Missing required fields' });

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    'INSERT INTO customers (name, email, password, contact_no) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, contact_no || null],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Customer registered successfully' });
    }
  );
};

// Login
exports.loginCustomer = (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", req.body);
  db.query('SELECT * FROM customers WHERE email = ?', [email], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'User not found' });

    const user = result[0];
    console.log(user);
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.customer_id, role: 'customer' }, JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // only over HTTPS in prod
      sameSite: 'Lax', // or 'Lax' depending on cross-site needs
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      path: '/'
    });

    res.json({
      message: 'Login successful',
      id: user.customer_id,
      name: user.name,
      email: user.email
    });
  });
};

// Get profile
exports.getCustomerProfile = (req, res) => {
  const { id } = req.params;
  db.query('SELECT id, name, email, contact_no FROM customers WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Customer not found' });
    res.json(result[0]);
  });
};


exports.logout = (req, res) => {
  // Clear the JWT cookie if it exists
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: 'strict',
    path: '/'
  });
  
  // Note: localStorage tokens are cleared on the frontend
  res.status(200).json({ message: 'Logged out successfully' });
};