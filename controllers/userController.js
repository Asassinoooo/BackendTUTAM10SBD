const pool = require('../config/db');
const bcrypt = require('bcrypt');

const deleteUser = async (req, res) => {
  const { id } = req.params;
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: 'Password is required to delete account' });
  }

  try {
    const userResult = await pool.query('SELECT password FROM users WHERE id = $1', [id]);
    
    if (userResult.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, userResult.rows[0].password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    
    res.status(200).json({ message: 'User and associated chat deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { deleteUser };
