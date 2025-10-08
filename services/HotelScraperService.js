const puppeteer = require('puppeteer');
const BrowserService = require('./BrowserService');
const ScrapingError = require('../errors/ScrapingError');

class HotelScraperService {
    async searchHotels(checkin, checkout) {
        let browser;
        try {
            const template = process.env.SCRAPING_URL_TEMPLATE;
            const url = template
            .replace('{checkin}', checkin)
            .replace('{checkout}', checkout);
            
            browser = await BrowserService.getBrowser();
            
            const page = await browser.newPage();
                await page.goto(url, { 
                    waitUntil: 'networkidle2',
                    timeout: 30000
                });
                
            try {
                await page.waitForSelector('#carregandoStatus', { 
                    hidden: true,
                    timeout: 10000 
                });
                
                console.log('✅ Loading desapareceu');
            } catch (error) {
                console.log('⚠️  Loading não apareceu ou já tinha sumido, continuando...');
            }

            await page.waitForSelector('.row.borda-cor', {
                visible: true,
                timeout: 10000
            });

            const hotels = await page.evaluate(() => {
                const hotelSections = Array.from(document.querySelectorAll(".row.borda-cor"));
        
                const hotelsData = hotelSections.map((hotelSection) => ({
                    name: hotelSection.querySelector('[data-campo="titulo"]')?.textContent.trim(),
                    description: hotelSection.querySelector('.quarto.descricao')?.textContent
                        ?.replace(/\n/g, ' ')
                        ?.replace(/\s+/g, ' ')
                        ?.trim(),
                    price: hotelSection.querySelectorAll('b[data-campo="valor"]')[1]?.textContent?.trim(),
                    image: hotelSection.querySelector('[data-fancybox="images"]')?.getAttribute('href')
                }));
                
                return hotelsData.filter((hotel) => hotel.name && hotel.description && hotel.price && hotel.image);
            });
            return hotels;
        }
        catch (error) {
            if (error.name === 'TimeoutError') {
                throw new ScrapingError('Page loading timeout, site may be down');
            }
            
            throw new ScrapingError('Unexpected error during scraping');
        }
        finally {
            await BrowserService.closeBrowser(browser);
        }
    }
}

module.exports = HotelScraperService;