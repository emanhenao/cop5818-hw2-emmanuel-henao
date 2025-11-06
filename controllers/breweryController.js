const Brewery = require('../models/Brewery');

// CRUD
exports.create = async (req, res, next) => {
  try {
    const doc = await Brewery.create(req.body);
    res.status(201).json(doc);
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const { q } = req.query;
    const query = q ? { $text: { $search: q } } : {};
    const docs = await Brewery.find(query).limit(500);
    res.json(docs);
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const doc = await Brewery.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await Brewery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json(doc);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await Brewery.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) { next(err); }
};
