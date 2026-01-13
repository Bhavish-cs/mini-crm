const sheetsService = require('../services/sheetsService');

exports.getStats = async (req, res) => {
    try {
        // Get all data
        const leads = await sheetsService.getSheetData('Leads');
        const contacts = await sheetsService.getSheetData('Contacts');
        const deals = await sheetsService.getSheetData('Deals');
        const activities = await sheetsService.getSheetData('Activities');

        // Calculate stats
        const totalLeads = leads.length;
        const totalContacts = contacts.length;
        const totalDeals = deals.length;

        // Calculate total deal value
        const totalDealValue = deals.reduce((sum, deal) => {
            return sum + (parseFloat(deal.value) || 0);
        }, 0);

        // Leads by status
        const leadsByStatus = {
            New: leads.filter(l => l.status === 'New').length,
            Contacted: leads.filter(l => l.status === 'Contacted').length,
            Qualified: leads.filter(l => l.status === 'Qualified').length,
            Lost: leads.filter(l => l.status === 'Lost').length,
        };

        // Deals by stage
        const dealsByStage = {
            Prospecting: deals.filter(d => d.stage === 'Prospecting').length,
            Qualification: deals.filter(d => d.stage === 'Qualification').length,
            Proposal: deals.filter(d => d.stage === 'Proposal').length,
            Negotiation: deals.filter(d => d.stage === 'Negotiation').length,
            'Closed Won': deals.filter(d => d.stage === 'Closed Won').length,
            'Closed Lost': deals.filter(d => d.stage === 'Closed Lost').length,
        };

        // Pending activities
        const pendingActivities = activities.filter(a => a.status === 'Pending').length;

        res.json({
            success: true,
            data: {
                totalLeads,
                totalContacts,
                totalDeals,
                totalDealValue,
                pendingActivities,
                leadsByStatus,
                dealsByStage,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getRecentActivities = async (req, res) => {
    try {
        const activities = await sheetsService.getSheetData('Activities');

        // Sort by createdAt and get last 10
        const recentActivities = activities
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 10);

        res.json({ success: true, data: recentActivities });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
