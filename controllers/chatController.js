const pool = require('../config/db');

const getChatHistory = async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await pool.query('SELECT messages FROM chats WHERE user_id = $1', [userId]);
    
    if (result.rowCount === 0) {
      return res.status(200).json({ messages: [] });
    }

    res.status(200).json({ messages: result.rows[0].messages });
  } catch (error) {
    console.error('Error fetching chat:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateChatHistory = async (req, res) => {
  const { userId } = req.params;
  const { messages } = req.body;

  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages must be an array' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO chats (user_id, messages) 
       VALUES ($1, $2) 
       ON CONFLICT (user_id) 
       DO UPDATE SET messages = EXCLUDED.messages, updated_at = timezone('utc'::text, now()) 
       RETURNING messages`,
      [userId, JSON.stringify(messages)]
    );

    res.status(200).json({ message: 'Chat updated successfully', messages: result.rows[0].messages });
  } catch (error) {
    console.error('Error updating chat:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getChatHistory, updateChatHistory };
