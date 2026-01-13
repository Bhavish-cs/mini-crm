const express = require('express');
const router = express.Router();
const dealsController = require('../controllers/dealsController');

router.get('/', dealsController.getAllDeals);
router.get('/:id', dealsController.getDealById);
router.post('/', dealsController.createDeal);
router.put('/:id', dealsController.updateDeal);
router.delete('/:id', dealsController.deleteDeal);
router.get('/stage/:stage', dealsController.getDealsByStage);

module.exports = router;
