class ScrapingError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ScrapingError';
        this.timestamp = new Date().toISOString();
    }
};

module.exports = ScrapingError;