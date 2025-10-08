
class ZodValidationMiddleware {

    static validate(zodSchema) {
        return(req, res, next) => {
            try {
                const validatedData = zodSchema.parse(req.body);
                req.body = validatedData;
                next();
            } catch (error) {
                next(error);
            }
        }
    }
}

module.exports = ZodValidationMiddleware;