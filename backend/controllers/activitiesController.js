const sheetsService = require('../services/sheetsService');

exports.getAllActivities = async (req, res) => {
    try {
        const activities = await sheetsService.getSheetData('Activities');
        res.json({ success: true, data: activities });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getActivityById = async (req, res) => {
    try {
        const { id } = req.params;
        const activity = await sheetsService.findRowById('Activities', id);

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        res.json({ success: true, data: activity });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createActivity = async (req, res) => {
    try {
        const { relatedTo, relatedId, type, subject, description, dueDate, status, assignedTo } = req.body;

        const id = await sheetsService.getNextId('activity');

        const newActivity = {
            id,
            relatedTo: relatedTo || 'Lead',
            relatedId: relatedId || '',
            type: type || 'Call',
            subject,
            description: description || '',
            dueDate: dueDate || '',
            status: status || 'Pending',
            assignedTo: assignedTo || '',
            createdAt: new Date().toISOString(),
            completedAt: '',
        };

        await sheetsService.appendRow('Activities', newActivity);

        res.status(201).json({ success: true, data: newActivity });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateActivity = async (req, res) => {
    try {
        const { id } = req.params;
        const activity = await sheetsService.findRowById('Activities', id);

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        const updatedActivity = {
            ...activity,
            ...req.body,
        };

        // If status changed to Completed, set completedAt
        if (req.body.status === 'Completed' && activity.status !== 'Completed') {
            updatedActivity.completedAt = new Date().toISOString();
        }

        await sheetsService.updateRow('Activities', activity._rowIndex, updatedActivity);

        res.json({ success: true, data: updatedActivity });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteActivity = async (req, res) => {
    try {
        const { id } = req.params;
        const activity = await sheetsService.findRowById('Activities', id);

        if (!activity) {
            return res.status(404).json({ success: false, message: 'Activity not found' });
        }

        await sheetsService.deleteRow('Activities', activity._rowIndex);

        res.json({ success: true, message: 'Activity deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getActivitiesByRelated = async (req, res) => {
    try {
        const { relatedTo, relatedId } = req.params;
        const activities = await sheetsService.getFilteredData('Activities', { relatedTo, relatedId });

        res.json({ success: true, data: activities });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
