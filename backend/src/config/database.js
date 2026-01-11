import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}`
        );
        console.log(
            `connected to database: ${connectionInstance.connection.name}`
        );
    } catch (error) {
        console.error('database connection failed', error);
        process.exit(1);
    }
}

export default connectDB;