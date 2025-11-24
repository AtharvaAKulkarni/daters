const db = require('../config/db.js');

// Get all menu items
exports.getAllMenu = (req, res) => {
  db.query('SELECT * FROM menu', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};


// Get single menu item
exports.getMenuItemById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM menu WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length === 0) return res.status(404).json({ message: 'Item not found' });
    res.json(result[0]);
  });
};

// Add new menu item
exports.addMenuItem = (req, res) => {
  const { name, price, category, availability } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'Name and price required' });

  db.query(
    'INSERT INTO menu (name, price, category, availability) VALUES (?, ?, ?, ?)',
    [name, price, category || 'General', availability || 1],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Menu item added successfully' });
    }
  );
};

// Update menu item
exports.updateMenuItem = (req, res) => {
  const { id } = req.params;
  const { name, price, category, availability } = req.body;

  db.query(
    'UPDATE menu SET name=?, price=?, category=?, availability=? WHERE id=?',
    [name, price, category, availability, id],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Menu item updated successfully' });
    }
  );
};

// Delete menu item
exports.deleteMenuItem = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM menu WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Menu item deleted successfully' });
  });
};
