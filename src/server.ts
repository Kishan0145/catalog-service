require('dotenv').config();
const config = require('./config/config');
const express = require('express');
const prisma = require('./config/prisma');

const app = express();
app.use(express.json());

const { PORT } = config;

app.get('/health', async (_req: any, res: any) => {
	try {
		await prisma.$queryRaw`SELECT 1`;
		res.json({ status: 'ok', db: 'connected' });
	} catch (err) {
		res.status(500).json({ status: 'error', db: 'disconnected',error:err });
	}
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});