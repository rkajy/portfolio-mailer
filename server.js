const express = require('express');
const appRoute = require('./Routes/Routes.js')
const config = require("config");

const app = express();
//const PORT = process.env.PORT || 5000;
const PORT = config.get("app_port");

app.use(express.json());

/** routes */
app.use(config.get("prefix_route"), appRoute);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})