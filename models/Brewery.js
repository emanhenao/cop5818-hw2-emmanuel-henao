const mongoose = require('mongoose');

const BrewerySchema = new mongoose.Schema({
  id: { type: String, index: true },
  name: { type: String, required: true, index: true },
  brewery_type: { type: String, index: true },
  address_1: String,
  city: { type: String, index: true },
  state_province: String,
  state: { type: String, index: true },
  postal_code: String,
  country: String,
  longitude: Number,
  latitude: Number,
  phone: String,
  website_url: String,
  street: String
}, { timestamps: true });

BrewerySchema.index({ name: 'text', city: 'text', state: 'text' });

module.exports = mongoose.model('Brewery', BrewerySchema);
