import { MongoClient } from 'mongodb';

export const connectDB = async () => {
    const connectionString = `mongodb+srv://${(process.env.DB_USER)}:${(process.env.DB_PASSWORD)}@cluster0.zwgy99z.mongodb.net/?appName=Cluster0`;
    const client = await MongoClient.connect(connectionString);
    const db = client.db('Tech-Radar');
    const technologyCollection = db.collection('technologies');
    const userCollection = db.collection('users');

    return {db, technologyCollection, userCollection};
}
