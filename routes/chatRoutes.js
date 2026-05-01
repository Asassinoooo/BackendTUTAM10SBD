const express = require('express');
const router = express.Router();
const { getChatHistory, updateChatHistory } = require('../controllers/chatController');

router.get('/:userId', getChatHistory);
router.put('/:userId', updateChatHistory);

module.exports = router;
