const express = require('express');
const router = express.Router();

// Placeholder routes
router.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Upload routes working' });
});

module.exports = router;
