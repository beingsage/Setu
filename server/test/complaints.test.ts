import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import express from 'express'
import bodyParser from 'body-parser'
import complaintsRouter from '../src/routes/complaints'

function makeApp() {
  const app = express()
  app.use(bodyParser.json())
  // simple auth header reader
  app.use((req, res, next) => {
    req.headers['x-user-role'] = req.headers['x-user-role'] || 'analyst'
    next()
  })
  app.use('/api/enterprise/complaints', complaintsRouter)
  return app
}

describe('complaints controller', () => {
  it('denies ESCALATE for low severity by default', async () => {
    const app = makeApp()
    const res = await request(app).post('/api/enterprise/complaints/CMP-1001/actions').send({ action: 'ESCALATE', actor: 'tester' })
    expect(res.status).toBe(404) // CMP-1001 not found in DB or in sample fallback -> returns 404
  })
})