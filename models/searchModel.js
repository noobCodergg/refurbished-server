const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  terms: [
    {
      term: { type: String, required: true },
      count: { type: Number, default: 1 }
    }
  ]
});

module.exports = mongoose.model('searches', searchSchema);
