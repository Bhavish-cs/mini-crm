const sheetsService = require('../services/sheetsService');

// Get all leads
exports.getAllLeads = async (req, res) => {
    try {
        const leads = await sheetsService.getSheetData('Leads');
        res.json({ success: true, data: leads });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get single lead
exports.getLeadById = async (req, res) => {
    try {
        const { id } = req.params;
        const lead = await sheetsService.findRowById('Leads', id);

        if (!lead) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        res.json({ success: true, data: lead });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Create new lead
exports.createLead = async (req, res) => {
    try {
        const { name, email, phone, company, source, status, assignedTo, notes } = req.body;

        // Generate ID
        const id = await sheetsService.getNextId('lead');

        const newLead = {
            id,
            name,
            email,
            phone,
            company,
            source: source || 'Website',
            status: status || 'New',
            assignedTo: assignedTo || '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            notes: notes || '',
        };

        await sheetsService.appendRow('Leads', newLead);

        res.status(201).json({ success: true, data: newLead });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update lead
exports.updateLead = async (req, res) => {
    try {
        const { id } = req.params;
        const lead = await sheetsService.findRowById('Leads', id);

        if (!lead) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        const updatedLead = {
            ...lead,
            ...req.body,
            updatedAt: new Date().toISOString(),
        };

        await sheetsService.updateRow('Leads', lead._rowIndex, updatedLead);

        res.json({ success: true, data: updatedLead });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete lead
exports.deleteLead = async (req, res) => {
    try {
        const { id } = req.params;
        const lead = await sheetsService.findRowById('Leads', id);

        if (!lead) {
            return res.status(404).json({ success: false, message: 'Lead not found' });
        }

        await sheetsService.deleteRow('Leads', lead._rowIndex);

        res.json({ success: true, message: 'Lead deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get leads by status
exports.getLeadsByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const leads = await sheetsService.getFilteredData('Leads', { status });

        res.json({ success: true, data: leads });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
