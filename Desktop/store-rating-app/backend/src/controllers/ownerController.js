const db = require('../config/db');

const getOwnerDashboard = async (req, res) => {
  const ownerId = req.user.id;
  try {
    const [storeRows] = await db.query('SELECT id FROM stores WHERE owner_id = ?', [ownerId]);
    if (storeRows.length === 0) {
      return res.json({ averageRating: null, raters: [] });
    }
    const storeId = storeRows[0].id;
    const [[{ averageRating }]] = await db.query(
      'SELECT ROUND(AVG(rating), 2) as averageRating FROM ratings WHERE store_id = ?',
      [storeId]
    );
    const [raters] = await db.query(`
      SELECT u.id, u.name, u.email, r.rating, r.updated_at
      FROM ratings r
      JOIN users u ON u.id = r.user_id
      WHERE r.store_id = ?
      ORDER BY r.updated_at DESC
    `, [storeId]);
    return res.json({ averageRating, raters });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getOwnerDashboard };
