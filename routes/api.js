const router = require('express').Router();
const brewery = require('../controllers/breweryController');
const q = require('../controllers/questionsController');

// CRUD routes
router.post('/breweries', brewery.create);
router.get('/breweries', brewery.list);
router.get('/breweries/:id', brewery.getById);
router.put('/breweries/:id', brewery.update);
router.delete('/breweries/:id', brewery.remove);

// Question endpoints
router.get('/questions/q1', q.q1_totalBreweries);
router.get('/questions/q2', q.q2_distributionByType);
router.get('/questions/q3', q.q3_stateWithMost);
router.get('/questions/q4', q.q4_cityWithMost);
router.get('/questions/q5', q.q5_percentMicro);
router.get('/questions/q6', q.q6_uniqueDomains);
router.get('/questions/q7', q.q7_avgPerState);
router.get('/questions/q8', q.q8_top5States);

module.exports = router;
