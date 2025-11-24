const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'sj38sjsn$2jd@Xx920!aQwZ!5pL';
exports.adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  db.query("SELECT * FROM customers WHERE email = ?", [email], (err, result) => {
    if (err){
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.length === 0)
      return res.status(404).json({ message: "User not found" });

    const user = result[0];

    // ✅ Ensure user is actually an admin
    if (user.role !== "admin")
      return res.status(403).json({ message: "Access denied — not an admin" });

    // ✅ Verify password
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // ✅ Generate JWT for admin
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    // ✅ Send token as cookie
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "Lax",
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      message: "Admin login successful",
      id: user.id,
      name: user.name,
      role: user.role,
      token:token
    });
  });
};

exports.updateStatus=(req, res)=>{
  const {id}=req.params;
  if(!id) return res.status(500).json({message:'No id provided'});
  const query='UPDATE orders SET order_status=? WHERE id=?'
  db.query(query, ['Delivered', id], (err, results)=>{
    if(err){
      console.log(err)
      return res.status(500).json({message:'Couldnt update stauts', err:err})
    }
    return res.status(200).json({message:'Status Updated'})
  })
}

exports.addMenuItem = (req, res) => {
    const data = req.body;
    const query = 'INSERT INTO menu (name, description, price, category, availibility) VALUES(?, ?, ?, ?, ?)'

    db.query(query, [data.name, data.description, data.price, data.category, data.availibility], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Database error couldnt add item.", err: err });
        }
        return res.status(200).json({ message: 'Item added succesfully' });
    })
}