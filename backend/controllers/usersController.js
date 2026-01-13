const sheetsService = require('../services/sheetsService');
const bcrypt = require('bcrypt');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await sheetsService.getSheetData('Users');

        // Remove passwords from response
        const safeUsers = users.map(user => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        });

        res.json({ success: true, data: safeUsers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await sheetsService.findRowById('Users', id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const { password, ...userWithoutPassword } = user;
        res.json({ success: true, data: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createUser = async (req, res) => {
    try {
        const { name, email, password, role, status } = req.body;

        // Check if email already exists
        const users = await sheetsService.getSheetData('Users');
        const existingUser = users.find(u => u.email === email);

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }

        const id = await sheetsService.getNextId('user');

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id,
            name,
            email,
            password: hashedPassword,
            role: role || 'Agent',
            status: status || 'Active',
            createdAt: new Date().toISOString(),
        };

        await sheetsService.appendRow('Users', newUser);

        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json({ success: true, data: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await sheetsService.findRowById('Users', id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const updatedUser = {
            ...user,
            ...req.body,
        };

        // If password is being updated, hash it
        if (req.body.password) {
            updatedUser.password = await bcrypt.hash(req.body.password, 10);
        }

        await sheetsService.updateRow('Users', user._rowIndex, updatedUser);

        const { password, ...userWithoutPassword } = updatedUser;
        res.json({ success: true, data: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await sheetsService.findRowById('Users', id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        await sheetsService.deleteRow('Users', user._rowIndex);

        res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
