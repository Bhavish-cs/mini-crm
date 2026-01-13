const { getSheets, getSpreadsheetId } = require('../config/googleSheets');

class SheetsService {
    constructor() {
        this.spreadsheetId = getSpreadsheetId();
    }

    // Get all data from a sheet
    async getSheetData(sheetName) {
        try {
            const sheets = getSheets();
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!A:Z`,
            });

            const rows = response.data.values;
            if (!rows || rows.length === 0) {
                return [];
            }

            // Convert to array of objects
            const headers = rows[0];
            const data = rows.slice(1).map((row, index) => {
                const obj = { _rowIndex: index + 2 }; // +2 because: 1 for header, 1 for 0-based index
                headers.forEach((header, i) => {
                    obj[header] = row[i] || '';
                });
                return obj;
            });

            return data;
        } catch (error) {
            console.error(`Error getting data from ${sheetName}:`, error.message);
            throw error;
        }
    }

    // Append a new row
    async appendRow(sheetName, data) {
        try {
            const sheets = getSheets();

            // Get headers to ensure correct order
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!1:1`,
            });

            const headers = response.data.values[0];
            const row = headers.map(header => data[header] || '');

            await sheets.spreadsheets.values.append({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!A:A`,
                valueInputOption: 'USER_ENTERED',
                resource: {
                    values: [row],
                },
            });

            return { success: true };
        } catch (error) {
            console.error(`Error appending row to ${sheetName}:`, error.message);
            throw error;
        }
    }

    // Update a row by row index
    async updateRow(sheetName, rowIndex, data) {
        try {
            const sheets = getSheets();

            // Get headers
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!1:1`,
            });

            const headers = response.data.values[0];
            const row = headers.map(header => data[header] !== undefined ? data[header] : '');

            await sheets.spreadsheets.values.update({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!A${rowIndex}:Z${rowIndex}`,
                valueInputOption: 'USER_ENTERED',
                resource: {
                    values: [row],
                },
            });

            return { success: true };
        } catch (error) {
            console.error(`Error updating row in ${sheetName}:`, error.message);
            throw error;
        }
    }

    // Delete a row
    async deleteRow(sheetName, rowIndex) {
        try {
            const sheets = getSheets();

            // Get sheet ID
            const spreadsheet = await sheets.spreadsheets.get({
                spreadsheetId: this.spreadsheetId,
            });

            const sheet = spreadsheet.data.sheets.find(s => s.properties.title === sheetName);
            if (!sheet) {
                throw new Error(`Sheet ${sheetName} not found`);
            }

            const sheetId = sheet.properties.sheetId;

            await sheets.spreadsheets.batchUpdate({
                spreadsheetId: this.spreadsheetId,
                resource: {
                    requests: [
                        {
                            deleteDimension: {
                                range: {
                                    sheetId: sheetId,
                                    dimension: 'ROWS',
                                    startIndex: rowIndex - 1,
                                    endIndex: rowIndex,
                                },
                            },
                        },
                    ],
                },
            });

            return { success: true };
        } catch (error) {
            console.error(`Error deleting row from ${sheetName}:`, error.message);
            throw error;
        }
    }

    // Find row by ID
    async findRowById(sheetName, id) {
        const data = await this.getSheetData(sheetName);
        return data.find(row => row.id === id);
    }

    // Get next ID for auto-increment
    async getNextId(entity) {
        try {
            const sheets = getSheets();
            const counterKey = `${entity}Counter`;

            // Get current counter value
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range: 'Config!A:B',
            });

            const rows = response.data.values;
            let counterRow = null;
            let rowIndex = -1;

            for (let i = 1; i < rows.length; i++) {
                if (rows[i][0] === counterKey) {
                    counterRow = rows[i];
                    rowIndex = i + 1;
                    break;
                }
            }

            let currentValue = counterRow ? parseInt(counterRow[1]) : 1;
            const nextValue = currentValue + 1;
            const formattedId = `${entity.toUpperCase()}_${String(currentValue).padStart(3, '0')}`;

            // Update counter
            if (rowIndex > 0) {
                await sheets.spreadsheets.values.update({
                    spreadsheetId: this.spreadsheetId,
                    range: `Config!B${rowIndex}`,
                    valueInputOption: 'USER_ENTERED',
                    resource: {
                        values: [[nextValue]],
                    },
                });
            } else {
                // Create new counter
                await sheets.spreadsheets.values.append({
                    spreadsheetId: this.spreadsheetId,
                    range: 'Config!A:B',
                    valueInputOption: 'USER_ENTERED',
                    resource: {
                        values: [[counterKey, nextValue]],
                    },
                });
            }

            return formattedId;
        } catch (error) {
            console.error(`Error getting next ID for ${entity}:`, error.message);
            throw error;
        }
    }

    // Get filtered data
    async getFilteredData(sheetName, filters) {
        const data = await this.getSheetData(sheetName);

        return data.filter(row => {
            return Object.keys(filters).every(key => {
                return row[key] === filters[key];
            });
        });
    }
}

module.exports = new SheetsService();
