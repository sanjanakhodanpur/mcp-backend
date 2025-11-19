const mongoose = require('mongoose');

const DogSchema = new mongoose.Schema({
  name: String,
  age: Number,
  breed: String,
  notes: String,
  images: [String],
  status: { type: String, enum: ['healthy', 'sick', 'unknown'], default: 'unknown' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Dog', DogSchema);
