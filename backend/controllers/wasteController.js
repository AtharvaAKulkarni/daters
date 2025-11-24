const db = require('../config/db.js');

// Get all waste records
exports.getAllWaste = (req, res) => {
  db.query('SELECT * FROM waste', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// Add waste record
exports.addWaste = (req, res) => {
  const { inventory_id, reason, date } = req.body;
  if (!inventory_id || !reason)
    return res.status(400).json({ message: 'Missing required fields' });

  db.query(
    'INSERT INTO waste (inventory_id, reason, date) VALUES (?, ?, ?)',
    [inventory_id, reason, date || new Date()],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Waste record added successfully' });
    }
  );
};

// Delete waste record
exports.deleteWaste = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM waste WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Waste record deleted successfully' });
  });
};
