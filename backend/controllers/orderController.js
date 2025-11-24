  const db = require('../config/db.js');

  // Place new order
  // ✅ Place new order (multiple items)
  exports.placeOrder = (req, res) => {
    const { customer_id, items, payment_status } = req.body;
    if (!customer_id || !items || !Array.isArray(items) || items.length === 0)
      return res.status(400).json({ message: 'Please Log in to place the order!' });

    // Step 1: Calculate total amount from menu table (safe backend calculation)
    const menuIds = items.map(i => i.menu_id);
    const placeholders = menuIds.map(() => '?').join(',');

    const menuQuery = `SELECT id, price FROM menu WHERE id IN (${placeholders})`;

    db.query(menuQuery, menuIds, (err, menuResults) => {
      if (err){
        console.log(err)
        return res.status(500).json({ message: 'Database error', error: err });
      }
      // Map menu prices
      const priceMap = {};
      menuResults.forEach(m => (priceMap[m.id] = m.price));

      // Calculate total
      let total_amount = 0;
      const orderItems = items.map(i => {
        const price = priceMap[i.menu_id] || 0;
        total_amount += price * i.quantity;
        return [i.menu_id, i.quantity, price];
      });

      // Step 2: Insert into orders table
      const orderQuery = `
        INSERT INTO orders (customer_id, total_amount, order_status, payment_status)
        VALUES (?, ?, 'Pending', ?)
      `;

      db.query(orderQuery, [customer_id, total_amount, payment_status || 'Pending'], (err2, result) => {
        if (err2) {
          console.log(err2)
          return res.status(500).json({ message: 'Database error', error: err2 });
        }

        const order_id = result.insertId;

        // Step 3: Insert all order_items
        const itemValues = orderItems.map(i => [order_id, ...i]);
        const itemQuery = `INSERT INTO order_items (order_id, menu_id, quantity, item_price) VALUES ?`;

        db.query(itemQuery, [itemValues], (err3) => {
          if (err3) return res.status(500).json({ message: 'Error inserting order items', error: err3 });

          // Step 4: Auto-create bill for this order
          const billQuery = `
            INSERT INTO bills (order_id, total_amount, payment_status)
            VALUES (?, ?, ?)
          `;
          db.query(billQuery, [order_id, total_amount, 'Unpaid'], (err4) => {
            if (err4){
              console.log(err4);
              return res.status(500).json({ message: 'Error creating bill', error: err4 });
            }
            res.status(201).json({
              message: 'Order placed and bill generated successfully',
              order_id,
              total_amount,
            });
          });
        });
      });
    });
  };


// ✅ Get all orders (Admin) — with items included
exports.getAllOrders = (req, res) => {
  const q = `
    SELECT 
      o.id AS order_id,
      c.name AS customer_name,
      o.total_amount,
      o.order_status,
      o.payment_status,
      o.order_date,
      m.name AS menu_item,
      oi.quantity,
      oi.item_price
    FROM orders o
    JOIN customers c ON o.customer_id = c.customer_id
    JOIN order_items oi ON o.id = oi.order_id
    JOIN menu m ON oi.menu_id = m.id
    ORDER BY o.order_date DESC;
  `;

  db.query(q, (err, results) => {
    if (err){
      console.log(err)
      return res.status(500).json({ message: 'Database error', error: err });
    }

    // ✅ Group by order_id so each order contains its items
    const orders = {};
    results.forEach(row => {
      if (!orders[row.order_id]) {
        orders[row.order_id] = {
          order_id: row.order_id,
          customer_name: row.customer_name,
          total_amount: row.total_amount,
          order_status: row.order_status,
          payment_status: row.payment_status,
          order_date: row.order_date,
          items: [],
        };
      }
      orders[row.order_id].items.push({
        menu_item: row.menu_item,
        quantity: row.quantity,
        item_price: row.item_price,
      });
    });

    res.json(Object.values(orders));
  });
};


  // ✅ Get specific customer’s orders
exports.getCustomerOrders = (req, res) => {
  const { id } = req.params;

  const q = `
    SELECT 
      o.id AS order_id,
      o.total_amount,
      o.order_status,
      o.payment_status,
      o.order_date,
      m.name AS menu_item,
      oi.quantity,
      oi.item_price
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN menu m ON oi.menu_id = m.id
    WHERE o.customer_id = ?
    ORDER BY o.order_date DESC;
  `;

  db.query(q, [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });

    const orders = {};
    results.forEach((row) => {
      if (!orders[row.order_id]) {
        orders[row.order_id] = {
          order_id: row.order_id,
          total_amount: row.total_amount,
          order_status: row.order_status,
          payment_status: row.payment_status,
          order_date: row.order_date,
          items: []
        };
      }

      orders[row.order_id].items.push({
        menu_item: row.menu_item,
        quantity: row.quantity,
        item_price: row.item_price
      });
    });

    // ✅ Convert object to array and sort by newest order_date
    const orderArray = Object.values(orders).sort(
      (a, b) => new Date(b.order_date) - new Date(a.order_date)
    );

    res.json(orderArray);
  });
};

exports.getCompletedOrders=(req, res)=>{
  db.query('SELECT * FROM completed_orders', (err, results)=>{
    if (err){
      console.log(err)
      return res.status(500).json({ message: 'Database error', error: err });
    }
    res.status(200).json(results)
  })
}