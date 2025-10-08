

class MockHotelScraperService {
    async searchHotels(checkin, checkout) {
        let hotels = [];
        hotels.push({ 
            name: 'Studio Casal', 
            description: 'Studio Casal', 
            price: 'R$ 1.092,00', 
            image: 'https://s3.sa-east-1.amazonaws.com/fasthotel.cdn/quartosTipo/214-1-1632320429599483292-thumb.jpg' 
        });
        return  hotels
    }
}

module.exports = MockHotelScraperService;