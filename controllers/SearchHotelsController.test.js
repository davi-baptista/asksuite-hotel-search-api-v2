import request from 'supertest';
import express from 'express';
import SearchHotelsController from '../controllers/SearchHotelsController'; // ← default import
import MockHotelScraperService from '../tests/mocks/MockHotelScraperService';

describe('Search Controller', () => {
    let searchHotelsController;
    let hotelScraperService;
    let testApp;

    beforeEach(() => {
        testApp = express();
        testApp.use(express.json());
        
        hotelScraperService = new MockHotelScraperService();
        searchHotelsController = new SearchHotelsController(hotelScraperService);
        
        testApp.post('/search', (req, res, next) => {
            searchHotelsController.execute(req, res, next);
        });
    });

    it('POST /search - should return hotels', async () => {
        const response = await request(testApp)
            .post('/search')
            .send({
                checkin: '2025-01-01',
                checkout: '2025-01-05'
            })
            .expect(200)

        expect(response.body).toEqual([{
            name: 'Studio Casal',
            description: 'Studio Casal',
            price: 'R$ 1.092,00',
            image: 'https://s3.sa-east-1.amazonaws.com/fasthotel.cdn/quartosTipo/214-1-1632320429599483292-thumb.jpg'
        }])
    });
});