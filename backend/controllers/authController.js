const sheetsService = require('../services/sheetsService');
const bcrypt = require('bcrypt');

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        // Find user by email
        const users = await sheetsService.getSheetData('Users');
        const user = users.find(u => u.email === email);

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Check if user is active
        if (user.status !== 'Active') {
            return res.status(401).json({ success: false, message: 'User account is not active' });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;

        res.json({
            success: true,
            message: 'Login successful',
            user: userWithoutPassword,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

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
            role: 'Agent',
            status: 'Active',
            createdAt: new Date().toISOString(),
        };

        await sheetsService.appendRow('Users', newUser);

        const { password: _, ...userWithoutPassword } = newUser;

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            user: userWithoutPassword,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
