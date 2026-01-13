const express = require('express');
const router = express.Router();
const activitiesController = require('../controllers/activitiesController');

router.get('/', activitiesController.getAllActivities);
router.get('/:id', activitiesController.getActivityById);
router.post('/', activitiesController.createActivity);
router.put('/:id', activitiesController.updateActivity);
router.delete('/:id', activitiesController.deleteActivity);
router.get('/related/:relatedTo/:relatedId', activitiesController.getActivitiesByRelated);

module.exports = router;
