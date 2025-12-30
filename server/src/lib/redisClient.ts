import Redis from 'ioredis'

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379'
const client = new Redis(REDIS_URL)

client.on('error', (e: any) => console.warn('redis error', e && e.message ? e.message : e))

export default client
