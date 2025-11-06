require('dotenv').config();
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const Brewery = require('../models/Brewery');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hw2_breweries';

async function loadData() {
  // Prefer data.js if present (module exporting an object with "data"),
  // otherwise fallback to breweries_dataset.json
  const candidates = [
    path.resolve(__dirname, '../data.js'),
    path.resolve(__dirname, '../data/breweries_dataset.json'),
    path.resolve(__dirname, '../breweries_dataset.json')
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      try {
        if (p.endsWith('.js')) {
          const obj = require(p);
          if (Array.isArray(obj)) return obj;
          if (obj && Array.isArray(obj.data)) return obj.data;
        } else {
          const raw = fs.readFileSync(p, 'utf8');
          const json = JSON.parse(raw);
          if (Array.isArray(json)) return json;
          if (json && Array.isArray(json.data)) return json.data;
        }
      } catch (e) {
        console.warn('[seed] failed to parse', p, e.message);
      }
    }
  }
  throw new Error('No dataset found. Place data.js or breweries_dataset.json in project root.');
}

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('[db] connected');
  const data = await loadData();
  console.log('[seed] inserting', data.length, 'rows');
  await Brewery.deleteMany({});
  await Brewery.insertMany(data);
  console.log('[seed] done');
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('[seed] error:', err);
  process.exit(1);
});
