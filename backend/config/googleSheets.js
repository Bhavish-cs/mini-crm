const { google } = require('googleapis');
const path = require('path');

let sheets = null;
let auth = null;

const initializeGoogleSheets = async () => {
    try {
        // Initialize auth with service account
        auth = new google.auth.GoogleAuth({
            keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const client = await auth.getClient();
        sheets = google.sheets({ version: 'v4', auth: client });

        console.log('✅ Google Sheets API initialized successfully');
        return sheets;
    } catch (error) {
        console.error('❌ Error initializing Google Sheets API:', error.message);
        throw error;
    }
};

const getSheets = () => {
    if (!sheets) {
        throw new Error('Google Sheets API not initialized. Call initializeGoogleSheets() first.');
    }
    return sheets;
};

const getSpreadsheetId = () => {
    return process.env.GOOGLE_SHEET_ID;
};

module.exports = {
    initializeGoogleSheets,
    getSheets,
    getSpreadsheetId,
};
