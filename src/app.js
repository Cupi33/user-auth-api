import express from "express";
import pool from "./db/index.js";
import router from "./route.js";

const app = express();
const PORT = 3001;

app.use(express.json())

app.use('/api', router)

// Test database connection
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        process.exit(1); // Exit if database fails
    }
};

testConnection();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});