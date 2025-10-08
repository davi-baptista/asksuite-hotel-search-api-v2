const ScrapingError = require("../errors/ScrapingError");

class ErrorHandlerMiddleware {
    static handle(error, req, res, next) {
        console.error('Error caught by middleware:', error);

        if (error.name === 'ZodError') {
            return res.status(400).json({
                success: false,
                error: 'Validation Error',
                details: error.errors
            });
        }

        if (error instanceof ScrapingError) {
            return res.status(502).json({
                success: false,
                error: 'Scraping Error',
                message: error.message,
            });
        }

        res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: error.message
        });
    }
}

module.exports = ErrorHandlerMiddleware;