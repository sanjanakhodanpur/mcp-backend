const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Report = require('../models/Report');
const { uploadImageBase64 } = require('../utils/firebase');

// Create report (citizen submits a report)
router.post('/', auth, async (req, res) => {
  try {
    const { notes, location, imagesBase64, dogId } = req.body;

    const uploadedUrls = [];
    if (imagesBase64 && imagesBase64.length) {
      for (let i = 0; i < imagesBase64.length; i++) {
        const url = await uploadImageBase64(imagesBase64[i]);
        uploadedUrls.push(url);
      }
    }

    const report = new Report({
      reporter: req.user.id,
      notes,
      location: { type: 'Point', coordinates: [location.lng, location.lat] },
      images: uploadedUrls,
      dog: dogId || undefined,
    });

    await report.save();
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all reports (for NGO dashboard)
router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('reporter', 'name email')
      .populate('dog');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
