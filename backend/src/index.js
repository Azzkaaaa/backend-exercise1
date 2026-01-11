import dotenv from 'dotenv';
import connectDB from './config/database.js';
import app from './app.js';

dotenv.config({
    path: "./.env"
});

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(process.env.PORT, () => {
            console.log(`server is running on port ${process.env.PORT}`);
        });

        server.on('error', (error) => {
            console.error('server failed to start', error);
            process.exit(1);
        })

    } catch (error) {
        console.error('failed to start application', error);
        process.exit(1);
    }
} 

startServer();