import neo4j from 'neo4j-driver'

const NEO4J_URL = process.env.NEO4J_URL || 'bolt://localhost:7687'
const NEO4J_AUTH = process.env.NEO4J_AUTH || 'neo4j/securegig'

let driver: any = null
try {
  const [user, pass] = NEO4J_AUTH.split('/')
  driver = neo4j.driver(NEO4J_URL, neo4j.auth.basic(user, pass))
} catch (e: any) {
  console.warn('neo4j client not initialized', e && e.message ? e.message : e)
}

export async function addComplaintAgentRelation(complaintId: string, agentId: string) {
  if (!driver) return
  const session = driver.session()
  try {
    await session.run(
      'MERGE (c:Complaint {id:$cid}) MERGE (a:Agent {id:$aid}) MERGE (a)-[:INVOLVED_IN]->(c)',
      { cid: complaintId, aid: agentId }
    )
  } catch (e: any) {
    console.warn('neo4j write failed', e && e.message ? e.message : e)
  } finally {
    await session.close()
  }
}
