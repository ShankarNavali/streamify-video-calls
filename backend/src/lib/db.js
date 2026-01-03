import mongoose from "mongoose";

export const connectDb = async () => {
	try {
		const conn = await mongoose.connect(process.env.MONGO_URL);
		console.log(`MongoDb Connected: ${conn.connection.host}`);
	} catch (error) {
		console.log("Errpr in connecting to mongoDb", error);
		process.exit(1); //1 means failure
	}
};
