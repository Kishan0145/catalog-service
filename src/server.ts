

require('dotenv').config()
const config = require('./config/config');
const express = require('express');
const app =express()

const {port} = config;

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});