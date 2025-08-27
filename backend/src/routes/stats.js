// src/routes/stats.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../data/items.json');

let cachedStats = null;
let lastComputed = null;

// Helper: compute stats
async function computeStats() {
  const raw = await fs.readFile(DATA_PATH, 'utf8');
  const items = JSON.parse(raw);
  return {
    total: items.length,
    averagePrice:
      items.reduce((acc, cur) => acc + cur.price, 0) / items.length
  };
}

// Watch file changes → reset cache
require('fs').watchFile(DATA_PATH, () => {
  console.log('items.json changed → invalidating stats cache');
  cachedStats = null;
});

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    if (!cachedStats) {
      cachedStats = await computeStats();
      lastComputed = Date.now();
    }

    res.json({
      ...cachedStats,
      cachedAt: lastComputed
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
