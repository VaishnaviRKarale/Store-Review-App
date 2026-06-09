const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const db = require('../config/db');

const getDashboardStats = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.query("SELECT COUNT(*) as totalUsers FROM users WHERE role != 'admin'");
    const [[{ totalStores }]] = await db.query('SELECT COUNT(*) as totalStores FROM stores');
    const [[{ totalRatings }]] = await db.query('SELECT COUNT(*) as totalRatings FROM ratings');
    return res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getUsers = async (req, res) => {
  const { name, email, address, role, sortBy = 'name', sortOrder = 'asc' } = req.query;
  const allowedSort = ['name', 'email', 'address', 'role'];
  const col = allowedSort.includes(sortBy) ? sortBy : 'name';
  const order = sortOrder === 'desc' ? 'DESC' : 'ASC';
  let query = `
    SELECT u.id, u.name, u.email, u.address, u.role,
      ROUND(AVG(r.rating), 2) as averageRating
    FROM users u
    LEFT JOIN stores s ON s.owner_id = u.id
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1
  `;
  const params = [];
  if (name) { query += ' AND u.name LIKE ?'; params.push(`%${name}%`); }
  if (email) { query += ' AND u.email LIKE ?'; params.push(`%${email}%`); }
  if (address) { query += ' AND u.address LIKE ?'; params.push(`%${address}%`); }
  if (role) { query += ' AND u.role = ?'; params.push(role); }
  query += ` GROUP BY u.id ORDER BY u.${col} ${order}`;
  try {
    const [rows] = await db.query(query, params);
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query(`
      SELECT u.id, u.name, u.email, u.address, u.role,
        ROUND(AVG(r.rating), 2) as averageRating
      FROM users u
      LEFT JOIN stores s ON s.owner_id = u.id
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE u.id = ?
      GROUP BY u.id
    `, [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'User not found' });
    return res.json(rows[0]);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const createUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { name, email, password, address, role } = req.body;
  if (!['admin', 'user', 'store_owner'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }
  try {
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(409).json({ message: 'Email already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashed, address, role]
    );
    return res.status(201).json({ message: 'User created', id: result.insertId });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getStores = async (req, res) => {
  const { name, email, address, sortBy = 'name', sortOrder = 'asc' } = req.query;
  const allowedSort = ['name', 'email', 'address', 'averageRating'];
  const col = allowedSort.includes(sortBy) ? sortBy : 'name';
  const order = sortOrder === 'desc' ? 'DESC' : 'ASC';
  let query = `
    SELECT s.id, s.name, s.email, s.address,
      ROUND(AVG(r.rating), 2) as averageRating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1
  `;
  const params = [];
  if (name) { query += ' AND s.name LIKE ?'; params.push(`%${name}%`); }
  if (email) { query += ' AND s.email LIKE ?'; params.push(`%${email}%`); }
  if (address) { query += ' AND s.address LIKE ?'; params.push(`%${address}%`); }
  query += ` GROUP BY s.id ORDER BY ${col === 'averageRating' ? 'averageRating' : `s.${col}`} ${order}`;
  try {
    const [rows] = await db.query(query, params);
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const createStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { name, email, address, owner_id } = req.body;
  try {
    const [existing] = await db.query('SELECT id FROM stores WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(409).json({ message: 'Store email already exists' });
    const [result] = await db.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, owner_id || null]
    );
    return res.status(201).json({ message: 'Store created', id: result.insertId });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getDashboardStats, getUsers, getUserById, createUser, getStores, createStore };
