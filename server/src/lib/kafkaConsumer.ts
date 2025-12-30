import { Kafka } from 'kafkajs'
import { ingestEvent } from './analytics'
import Redis from 'ioredis'
import { ClickHouseClient } from '@clickhouse/client'
import { addComplaintAgentRelation } from './neo4jClient'

const KAFKA_BROKERS = (process.env.KAFKA_BOOTSTRAP_SERVERS || 'localhost:9092').split(',')
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379'
const CLICKHOUSE_URL = process.env.CLICKHOUSE_URL || 'http://localhost:8123'

let running = false

export async function startKafkaConsumer() {
  if (running) return
  running = true
  try {
    const kafka = new Kafka({ brokers: KAFKA_BROKERS })
    const consumer = kafka.consumer({ groupId: 'securegig-analytics' })
    await consumer.connect()
    await consumer.subscribe({ topic: 'complaint.action', fromBeginning: false })

    const redis = new Redis(REDIS_URL)
    let clickhouse: any = null
    try {
      clickhouse = new ClickHouseClient({ url: CLICKHOUSE_URL })
    } catch (e) {
      // continue without clickhouse
    }

    await consumer.run({
      eachMessage: async ({ topic, partition, message }: { topic: string; partition: number; message: any }) => {
        try {
          const text = message.value?.toString() || ''
          const ev = JSON.parse(text)
          // mirror into analytics ingest for in-memory summary
          ingestEvent(ev)

          // increment counters in redis
          const action = ev.action || ev.type || 'unknown'
          await redis.hincrby('analytics:actions', action, 1)
          const hk = new Date(ev.timestamp || Date.now()).toISOString().slice(0, 13)
          await redis.incr(`analytics:hour:${hk}`)

          // write a simple graph relation if payload has agentId
          if (ev.payload && ev.payload.agentId) {
            addComplaintAgentRelation(ev.payload.complaintId || ev.payload.complaintId, ev.payload.agentId).catch(() => {})
          }

          // optionally write to clickhouse raw table (if available)
          if (clickhouse) {
            try {
              await clickhouse.insert({ table: 'events_raw', values: [ { id: ev.id, type: ev.type || action, payload: JSON.stringify(ev.payload || {}), ts: ev.timestamp || new Date().toISOString() } ] })
            } catch (e) {
              // ignore clickhouse errors
            }
          }
        } catch (err) {
          console.warn('kafka consumer message error', err)
        }
      }
    })
  } catch (err) {
    console.warn('kafka consumer failed to start', err)
  }
}
