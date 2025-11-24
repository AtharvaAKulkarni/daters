const db = require('../config/db.js');

// Get all subscriptions
exports.getAllSubscriptions = (req, res) => {
  db.query('SELECT * FROM subscriptions', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// Get subscription by customer
exports.getSubscriptionByCustomer = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM subscriptions WHERE customer_id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(result);
  });
};

// Add new subscription
exports.addSubscription = (req, res) => {
  const { customer_id, start_date, expiry_date } = req.body;
  if (!customer_id || !start_date || !expiry_date)
    return res.status(400).json({ message: 'Missing required fields' });

  db.query(
    'INSERT INTO subscriptions (customer_id, start_date, expiry_date) VALUES (?, ?, ?)',
    [customer_id, start_date, expiry_date],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Subscription added successfully' });
    }
  );
};

// Delete subscription
exports.deleteSubscription = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM subscriptions WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Subscription deleted successfully' });
  });
};