const db = require('../config/db.js');

// Submit feedback
exports.submitFeedback = (req, res) => {
  const { customer_id, message, rating } = req.body;

  if (!customer_id || !message)
    return res.status(400).json({ message: 'Customer ID and message are required' });

  db.query(
    'INSERT INTO feedback (customer_id, message, rating) VALUES (?, ?, ?)',
    [customer_id, message, rating || null],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Feedback submitted successfully' });
    }
  );
};

// Get all feedback (admin)
exports.getAllFeedback = (req, res) => {
  db.query('SELECT * FROM feedback', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
};

// Get feedback by customer
exports.getFeedbackByCustomer = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM feedback WHERE customer_id=?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
};
