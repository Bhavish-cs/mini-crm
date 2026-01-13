const sheetsService = require('../services/sheetsService');

exports.getAllContacts = async (req, res) => {
    try {
        const contacts = await sheetsService.getSheetData('Contacts');
        res.json({ success: true, data: contacts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getContactById = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await sheetsService.findRowById('Contacts', id);

        if (!contact) {
            return res.status(404).json({ success: false, message: 'Contact not found' });
        }

        res.json({ success: true, data: contact });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createContact = async (req, res) => {
    try {
        const { leadId, name, email, phone, company, position, status, notes } = req.body;

        const id = await sheetsService.getNextId('contact');

        const newContact = {
            id,
            leadId: leadId || '',
            name,
            email,
            phone,
            company,
            position: position || '',
            status: status || 'Active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            notes: notes || '',
        };

        await sheetsService.appendRow('Contacts', newContact);

        res.status(201).json({ success: true, data: newContact });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateContact = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await sheetsService.findRowById('Contacts', id);

        if (!contact) {
            return res.status(404).json({ success: false, message: 'Contact not found' });
        }

        const updatedContact = {
            ...contact,
            ...req.body,
            updatedAt: new Date().toISOString(),
        };

        await sheetsService.updateRow('Contacts', contact._rowIndex, updatedContact);

        res.json({ success: true, data: updatedContact });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await sheetsService.findRowById('Contacts', id);

        if (!contact) {
            return res.status(404).json({ success: false, message: 'Contact not found' });
        }

        await sheetsService.deleteRow('Contacts', contact._rowIndex);

        res.json({ success: true, message: 'Contact deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getContactsByLead = async (req, res) => {
    try {
        const { leadId } = req.params;
        const contacts = await sheetsService.getFilteredData('Contacts', { leadId });

        res.json({ success: true, data: contacts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
