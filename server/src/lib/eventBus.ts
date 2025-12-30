type Event = { id: string; type: string; payload: any; timestamp: string }

const events: Event[] = []

export function publish(type: string, payload: any) {
  const e = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, type, payload, timestamp: new Date().toISOString() }
  events.push(e)
  // keep only last 200 events
  if (events.length > 200) events.shift()
  try {
    // try to ingest into analytics if available
    // dynamic import to avoid circular leak during startup
    const analytics = require("./analytics") as any
    if (analytics && typeof analytics.ingestEvent === "function") analytics.ingestEvent(e)
  } catch (err) {
    // ignore if analytics not present yet
  }

  try {
    // persist events to DB if available
    const EventModel = require("../models/Event").default
    if (EventModel && (EventModel as any).db && (EventModel as any).db.readyState === 1) {
      EventModel.create({ id: e.id, type: e.type, payload: e.payload, timestamp: e.timestamp }).catch((err: any) => {
        console.warn("failed to persist event", err)
      })
    }
  } catch (err) {
    // ignore
  }

  // publish to Kafka when available
  try {
    if (process.env.KAFKA_BOOTSTRAP_SERVERS) {
      const { Kafka } = require('kafkajs')
      const kafka = new Kafka({ brokers: (process.env.KAFKA_BOOTSTRAP_SERVERS || 'localhost:9092').split(',') })
      const producer = kafka.producer()
      producer.connect().then(() => {
        producer.send({ topic: 'complaint.action', messages: [{ key: e.id, value: JSON.stringify(e) }] }).catch(() => {})
      }).catch(() => {})
    }
  } catch (err) {
    // ignore kafka errors
  }

  return e
}

export function listEvents() {
  return events.slice().reverse()
}
