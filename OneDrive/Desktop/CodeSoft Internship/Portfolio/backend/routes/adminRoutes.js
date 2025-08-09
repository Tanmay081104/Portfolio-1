const express = require('express');
const router = express.Router();

// Placeholder routes
router.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Admin routes working' });
});

module.exports = router;
