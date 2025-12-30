const express = require('express')
const app = express()
app.use(express.json())

app.post('/api/lea/escalate', (req, res) => {
  const { complaintId, payload } = req.body
  const ref = `LEA-${Math.floor(Math.random() * 900000) + 100000}`
  const result = {
    lea_reference_id: ref,
    jurisdiction: payload?.jurisdiction || 'Lucknow',
    status: 'UNDER_INVESTIGATION',
    escalated_at: new Date().toISOString(),
    complaintId,
  }
  console.log('LEA mock received escalate', result)
  return res.json(result)
})

const port = process.env.PORT || 5001
app.listen(port, () => console.log('LEA mock listening on', port))
