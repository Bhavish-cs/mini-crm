const express = require('express');
const router = express.Router();
const leadsController = require('../controllers/leadsController');

router.get('/', leadsController.getAllLeads);
router.get('/:id', leadsController.getLeadById);
router.post('/', leadsController.createLead);
router.put('/:id', leadsController.updateLead);
router.delete('/:id', leadsController.deleteLead);
router.get('/status/:status', leadsController.getLeadsByStatus);

module.exports = router;
