const { z } = require('zod');

const searchSchema = z.object({
    checkin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'checkin must be in YYYY-MM-DD format'),
    checkout: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'checkout must be in YYYY-MM-DD format')
}).refine((data) => new Date(data.checkout) > new Date(data.checkin), {
    message: "checkout must be after checkin"
});

module.exports = searchSchema;