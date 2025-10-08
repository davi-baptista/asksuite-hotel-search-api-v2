
class SearchHotelsController {
    constructor(hotelScraper) {
        this.hotelScraper = hotelScraper;
    }

    async execute(req, res, next) {
        try {
            const {checkin, checkout} = req.body;

            const hotels = await this.hotelScraper.searchHotels(checkin, checkout);
            res.send(hotels);
        }
        catch (error) {
            next(error);
        }
    }
}

module.exports = SearchHotelsController;