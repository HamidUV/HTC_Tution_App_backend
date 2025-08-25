import app from './app.js';
import dotenv from 'dotenv';
import sequelize from './Config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  try {
    await sequelize.sync(); // Will create tables later from models
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  } catch (error) {
    console.error('Database sync error:', error);
  }
});