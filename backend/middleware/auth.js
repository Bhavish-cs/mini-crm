// Authentication middleware (for future JWT implementation)

const authenticate = (req, res, next) => {
    // TODO: Implement JWT token verification
    // For now, just pass through
    next();
};

const authorize = (...roles) => {
    return (req, res, next) => {
        // TODO: Implement role-based authorization
        // For now, just pass through
        next();
    };
};

module.exports = { authenticate, authorize };
