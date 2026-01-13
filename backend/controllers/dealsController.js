const sheetsService = require('../services/sheetsService');

exports.getAllDeals = async (req, res) => {
    try {
        const deals = await sheetsService.getSheetData('Deals');
        res.json({ success: true, data: deals });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getDealById = async (req, res) => {
    try {
        const { id } = req.params;
        const deal = await sheetsService.findRowById('Deals', id);

        if (!deal) {
            return res.status(404).json({ success: false, message: 'Deal not found' });
        }

        res.json({ success: true, data: deal });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createDeal = async (req, res) => {
    try {
        const { contactId, leadId, title, value, stage, probability, closeDate, assignedTo, notes } = req.body;

        const id = await sheetsService.getNextId('deal');

        const newDeal = {
            id,
            contactId: contactId || '',
            leadId: leadId || '',
            title,
            value: value || '0',
            stage: stage || 'Prospecting',
            probability: probability || '10',
            closeDate: closeDate || '',
            assignedTo: assignedTo || '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            notes: notes || '',
        };

        await sheetsService.appendRow('Deals', newDeal);

        res.status(201).json({ success: true, data: newDeal });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateDeal = async (req, res) => {
    try {
        const { id } = req.params;
        const deal = await sheetsService.findRowById('Deals', id);

        if (!deal) {
            return res.status(404).json({ success: false, message: 'Deal not found' });
        }

        const updatedDeal = {
            ...deal,
            ...req.body,
            updatedAt: new Date().toISOString(),
        };

        await sheetsService.updateRow('Deals', deal._rowIndex, updatedDeal);

        res.json({ success: true, data: updatedDeal });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteDeal = async (req, res) => {
    try {
        const { id } = req.params;
        const deal = await sheetsService.findRowById('Deals', id);

        if (!deal) {
            return res.status(404).json({ success: false, message: 'Deal not found' });
        }

        await sheetsService.deleteRow('Deals', deal._rowIndex);

        res.json({ success: true, message: 'Deal deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getDealsByStage = async (req, res) => {
    try {
        const { stage } = req.params;
        const deals = await sheetsService.getFilteredData('Deals', { stage });

        res.json({ success: true, data: deals });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
