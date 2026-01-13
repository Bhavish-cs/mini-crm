// Utility helper functions

const formatDate = (date) => {
    return new Date(date).toISOString();
};

const generateRandomString = (length = 10) => {
    return Math.random().toString(36).substring(2, length + 2);
};

const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone);
};

module.exports = {
    formatDate,
    generateRandomString,
    validateEmail,
    validatePhone,
};
