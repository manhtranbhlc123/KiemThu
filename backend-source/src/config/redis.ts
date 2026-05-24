import { createClient } from 'redis';
import dotenv from 'dotenv';

dotenv.config(); // đảm bảo đọc .env

const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}`,
  socket: {
    connectTimeout: 5000,
    keepAlive: 5000,
  },
});

redisClient.on('error', (err) => {
  console.error('❌ Redis Error:', err.message);
});

redisClient.on('connect', () => {
  console.log('✅ Redis Connected Successfully!');
});

(async () => {
  try {
    await redisClient.connect();
    console.log('🚀 Redis is ready to use!');
  } catch (error: any) {
    console.error('❌ Redis Connection Failed:', error.message);
  }
})();

export default redisClient;
