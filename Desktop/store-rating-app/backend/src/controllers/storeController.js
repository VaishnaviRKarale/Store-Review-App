const db = require('../config/db');

const getStores = async (req, res) => {
  const { name, address, sortBy = 'name', sortOrder = 'asc' } = req.query;
  const allowedSort = ['name', 'address', 'averageRating'];
  const col = allowedSort.includes(sortBy) ? sortBy : 'name';
  const order = sortOrder === 'desc' ? 'DESC' : 'ASC';
  const userId = req.user.id;
  let query = `
    SELECT s.id, s.name, s.address, s.email,
      ROUND(AVG(r.rating), 2) as averageRating,
      MAX(CASE WHEN r.user_id = ? THEN r.rating END) as userRating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1
  `;
  const params = [userId];
  if (name) { query += ' AND s.name LIKE ?'; params.push(`%${name}%`); }
  if (address) { query += ' AND s.address LIKE ?'; params.push(`%${address}%`); }
  query += ` GROUP BY s.id ORDER BY ${col === 'averageRating' ? 'averageRating' : `s.${col}`} ${order}`;
  try {
    const [rows] = await db.query(query, params);
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const submitRating = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }
  try {
    const [store] = await db.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (store.length === 0) return res.status(404).json({ message: 'Store not found' });
    await db.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = ?, updated_at = NOW()',
      [userId, storeId, rating, rating]
    );
    return res.json({ message: 'Rating submitted successfully' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getStores, submitRating };
