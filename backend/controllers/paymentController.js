const db = require('../config/db.js');

// Get all payments (admin)
exports.getAllPayments = (req, res) => {
  db.query('SELECT * FROM payments', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// Get payments by customer
exports.getPaymentsByCustomer = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM payments WHERE customer_id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
};

// Add new payment
exports.addPayment = (req, res) => {
  const { customer_id, type, amount, date } = req.body;
  if (!customer_id || !amount || !type)
    return res.status(400).json({ message: 'Missing required fields' });

  db.query(
    'INSERT INTO payments (customer_id, type, amount, date) VALUES (?, ?, ?, ?)',
    [customer_id, type, amount, date || new Date()],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Payment recorded successfully' });
    }
  );
};
