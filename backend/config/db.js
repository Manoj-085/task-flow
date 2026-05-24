const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod = null;

const connectDB = async () => {
  try {
    // Use in-memory MongoDB if MONGO_URI is localhost or not set
    const uri = process.env.MONGO_URI || '';
    const useInMemory = !uri || uri.includes('localhost') || uri.includes('127.0.0.1');

    let connectionUri = uri;

    if (useInMemory) {
      console.log('🔧 Starting in-memory MongoDB (no installation required)...');
      mongod = await MongoMemoryServer.create();
      connectionUri = mongod.getUri();
      console.log(`✅ In-memory MongoDB started`);
    }

    const conn = await mongoose.connect(connectionUri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ DB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Cleanup on exit
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  if (mongod) await mongod.stop();
  process.exit(0);
});

module.exports = connectDB;
