const db = require('../config/db.js');

// Get all inventory items
exports.getAllInventory = (req, res) => {
  db.query('SELECT * FROM inventory', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// Add inventory item
exports.addInventoryItem = (req, res) => {
  const { product_name, quantity_available, unit, reorder_level } = req.body;
  if (!product_name || !quantity_available)
    return res.status(400).json({ message: 'Missing required fields' });

  db.query(
    'INSERT INTO inventory (product_name, quantity_available, unit, reorder_level) VALUES (?, ?, ?, ?)',
    [product_name, quantity_available, unit || 'pcs', reorder_level || 10],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({ message: 'Inventory item added successfully' });
    }
  );
};

// Update inventory item
exports.updateInventoryItem = (req, res) => {
  const { id } = req.params;
  const { product_name, quantity_available, unit, reorder_level } = req.body;

  db.query(
    'UPDATE inventory SET product_name=?, quantity_available=?, unit=?, reorder_level=? WHERE id=?',
    [product_name, quantity_available, unit, reorder_level, id],
    (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Inventory updated successfully' });
    }
  );
};

// Delete inventory item
exports.deleteInventoryItem = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM inventory WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Inventory item deleted successfully' });
  });
};
