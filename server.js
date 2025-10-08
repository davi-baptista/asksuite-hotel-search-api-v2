require('dotenv').config();
const express = require('express');
const router = require('./routes/router.js');
const ErrorHandler = require('./middlewares/ErrorHandlerMiddleware');

const app = express();
app.use(express.json());

app.use('/', router);
app.use(ErrorHandler.handle);

const port = process.env.PORT;

app.listen(port || 8080, () => {
    console.log(`Listening on port ${port}`);
});
