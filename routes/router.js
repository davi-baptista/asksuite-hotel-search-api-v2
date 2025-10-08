const express = require('express');
const searchSchema = require('../schemas/search-schema');
const zodValidationMiddleware = require('../middlewares/ZodValidationMiddleware');
const SearchHotelsController = require('../controllers/SearchHotelsController');
const HotelScraperService = require('../services/HotelScraperService');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello Asksuite World!');
});

const hotelScraper = new HotelScraperService()
const searchHotels = new SearchHotelsController(hotelScraper);
router.post('/search', zodValidationMiddleware.validate(searchSchema), (req, res, next) => searchHotels.execute(req, res, next));

module.exports = router;
