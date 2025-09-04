const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000; // use Heroku’s PORT, fallback for local dev

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*"); // Allow all origins
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.use(express.json());

app.get('/', (req, res) => {
    // Generate a random integer between -30 and 30 inclusive
    const temperature = Math.floor(Math.random() * 61) - 30;
    let weatherCondition;
    switch (true) {
        case (temperature <= -15):
            weatherCondition = 'Freezing';
            break;
        case (temperature <= 0):
            weatherCondition = 'Snowy';
            break;
        case (temperature <= 10):
            weatherCondition = 'Cloudy';
            break;
        case (temperature <= 20):
            weatherCondition = 'Rainy';
            break;
        case (temperature <= 25):
            weatherCondition = 'Windy';
            break;
        default:
            weatherCondition = 'Sunny';
    }
    try {
        const data = {
            temperature,
            weatherCondition
        };
        res.status(200).json(data);
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

app.listen(PORT, () => {
  console.log(`Example app listening at http://localhost:${PORT}`);
});
