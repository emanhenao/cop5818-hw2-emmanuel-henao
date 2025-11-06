const Brewery = require('../models/Brewery');
const { toHostname } = require('../utils/answers');

// Helper: count map
function inc(map, key) {
  map.set(key, (map.get(key) || 0) + 1);
}

function topN(map, n=5) {
  return Array.from(map.entries()).sort((a,b)=>b[1]-a[1]).slice(0,n);
}

exports.q1_totalBreweries = async (req, res, next) => {
  try {
    const total = await Brewery.countDocuments();
    res.json({ question: 'How many breweries are in the dataset?', answer: total });
  } catch (err) { next(err); }
};

exports.q2_distributionByType = async (req, res, next) => {
  try {
    const rows = await Brewery.aggregate([
      { $group: { _id: '$brewery_type', count: { $sum: 1 } } },
      { $project: { _id: 0, brewery_type: '$_id', count: 1 } },
      { $sort: { count: -1 } }
    ]);
    res.json({ question: 'How many different distributions are there by brewery_type?', answer: rows });
  } catch (err) { next(err); }
};

exports.q3_stateWithMost = async (req, res, next) => {
  try {
    const row = await Brewery.aggregate([
      { $group: { _id: '$state', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);
    const top = row[0] ? { state: row[0]._id, count: row[0].count } : null;
    res.json({ question: 'What state has the most breweries?', answer: top });
  } catch (err) { next(err); }
};

exports.q4_cityWithMost = async (req, res, next) => {
  try {
    const row = await Brewery.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);
    const top = row[0] ? { city: row[0]._id, count: row[0].count } : null;
    res.json({ question: 'What city has the most breweries?', answer: top });
  } catch (err) { next(err); }
};

exports.q5_percentMicro = async (req, res, next) => {
  try {
    const [tot, micro] = await Promise.all([
      Brewery.countDocuments(),
      Brewery.countDocuments({ brewery_type: 'micro' })
    ]);
    const pct = tot ? (micro / tot) * 100 : 0;
    res.json({ question: "What is the percentage of 'micro' breweries?", answer: `${pct.toFixed(2)}%`, detail: { total: tot, micro } });
  } catch (err) { next(err); }
};

exports.q6_uniqueDomains = async (req, res, next) => {
  try {
    const rows = await Brewery.find({ website_url: { $exists: true, $ne: null } }, { website_url: 1 }).lean();
    const domains = new Set();
    for (const r of rows) {
      const host = toHostname(r.website_url);
      if (host) domains.add(host);
    }
    res.json({ question: 'How many different unique website domains are represented?', answer: domains.size });
  } catch (err) { next(err); }
};

exports.q7_avgPerState = async (req, res, next) => {
  try {
    const rows = await Brewery.aggregate([
      { $group: { _id: '$state', count: { $sum: 1 } } }
    ]);
    const total = rows.reduce((a,r)=>a+r.count, 0);
    const avg = rows.length ? (total / rows.length) : 0;
    res.json({ question: 'What is the average number of breweries per state?', answer: Number(avg.toFixed(2)) });
  } catch (err) { next(err); }
};

exports.q8_top5States = async (req, res, next) => {
  try {
    const rows = await Brewery.aggregate([
      { $group: { _id: '$state', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    const list = rows.map((r, i) => ({ rank: i+1, state: r._id, count: r.count }));
    res.json({ question: 'What are the top 5 states by brewery count?', answer: list });
  } catch (err) { next(err); }
};
