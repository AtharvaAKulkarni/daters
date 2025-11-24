const db = require('../config/db.js');

// Generate bill for an order
exports.generateBill = (req, res) => {
  const { order_id, total_amount, payment_status } = req.body;

  if (!order_id || !total_amount)
    return res.status(400).json({ message: 'Missing billing details' });

  db.query(
    'INSERT INTO bills (order_id, total_amount, payment_status) VALUES (?, ?, ?)',
    [order_id, total_amount, payment_status || 'Unpaid'],
    (err, result) => {
      if (err)
        return res.status(500).json({ message: 'Database error', error: err });
      res.status(201).json({
        message: 'Bill generated successfully',
        bill_id: result.insertId,
      });
    }
  );
};

// View all bills
exports.getAllBills = (req, res) => {
  db.query('SELECT * FROM bills', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
};

// Get bill by order id
exports.getBillByOrderId = (req, res) => {
  const { order_id } = req.params;
  db.query('SELECT * FROM bills WHERE order_id=?', [order_id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length === 0)
      return res.status(404).json({ message: 'Bill not found' });
    res.json(result[0]);
  });
};

// ✅ Get all bills for a specific customer (with item details)
exports.getBillsByCustomerId = (req, res) => {
  const { customer_id } = req.params;

  const q = `
    SELECT 
      b.id AS bill_id,
      b.order_id,
      b.total_amount,
      b.payment_status,
      b.created_at,
      o.order_status,
      o.order_date,
      m.name AS menu_item,
      oi.quantity,
      oi.item_price
    FROM bills b
    JOIN orders o ON b.order_id = o.id
    JOIN order_items oi ON o.id = oi.order_id
    JOIN menu m ON oi.menu_id = m.id
    WHERE o.customer_id = ?
    ORDER BY b.created_at DESC;
  `;

  db.query(q, [customer_id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    if (results.length === 0)
      return res.status(404).json({ message: 'No bills found for this customer' });

    // Group bills by bill_id so each bill has a list of items
    const bills = {};

    results.forEach(row => {
      if (!bills[row.bill_id]) {
        bills[row.bill_id] = {
          bill_id: row.bill_id,
          order_id: row.order_id,
          total_amount: row.total_amount,
          payment_status: row.payment_status,
          order_status: row.order_status,
          order_date: row.order_date,
          created_at: row.created_at,
          items: [],
        };
      }

      bills[row.bill_id].items.push({
        menu_item: row.menu_item,
        quantity: row.quantity,
        item_price: row.item_price,
      });
    });

    res.json(Object.values(bills));
  });
};


// PUT /bills/:billId/payment-status
exports.updateBillPaymentStatus = (req, res) => {
  const { billId } = req.params;
  const { payment_status } = req.body; // e.g., 'PAID', 'PENDING', 'FAILED'

  if (!payment_status) {
    return res.status(400).json({ message: 'payment_status is required' });
  }

  const sql = 'UPDATE bills SET payment_status = ? WHERE id = ?';
  db.query(sql, [payment_status, billId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Database error', error: err });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Bill not found' });
    }

    // fetch the latest log (written by the trigger) for confirmation
    const logSql = `
      SELECT id, bill_id, status, updated_at
      FROM payment_logs
      WHERE bill_id = ?
      ORDER BY updated_at DESC, id DESC
      LIMIT 1
    `;
    db.query(logSql, [billId], (logErr, rows) => {
      if (logErr) {
        console.error(logErr);
        return res.status(200).json({ message: 'Payment status updated, but failed to read log' });
      }
      return res.status(200).json({
        message: 'Payment status updated',
        lastLog: rows[0] || null
      });
    });
  });
};
