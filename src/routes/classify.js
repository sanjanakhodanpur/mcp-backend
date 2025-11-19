const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');

// This route sends an image to the AI model for classification
router.post('/', auth, async (req, res) => {
  try {
    const { imageUrl, imageBase64 } = req.body;

    const payload = imageUrl ? { image: imageUrl } : { image_base64: imageBase64 };

    const response = await axios.post(process.env.AI_API_URL, payload, {
      headers: { Authorization: `Bearer ${process.env.AI_API_KEY}` },
    });

    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Classification failed', details: err.message });
  }
});

module.exports = router;
