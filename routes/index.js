const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('ルート分割のテスト');
});

module.exports = router;
