import { writeFile, mkdir } from "fs/promises"

const API_URL = "https://cpw-tracker.p.rapidapi.com/"
const API_KEY = process.env.RAPIDAPI_KEY

if (!API_KEY) {
  console.error("Error: RAPIDAPI_KEY environment variable is required")
  process.exit(1)
}

function getDateRange() {
  const now = new Date()
  const endTime = now
  const startTime = new Date(now)
  startTime.setDate(startTime.getDate() - 7) // Last 7 days
  return {
    startTime: startTime.toISOString(),
    endTime: endTime.toISOString()
  }
}

const TRACKED_TOPICS = [
  { entities: "crypto exchanges", topic: "wash trading" },
  { entities: "crypto exchanges", topic: "market manipulation" },
  { entities: "crypto exchanges", topic: "regulatory enforcement" },
  { entities: "crypto exchanges", topic: "spoofing trading" },
  { entities: "DeFi protocols", topic: "exploit hack" },
]

async function fetchData() {
  const { startTime, endTime } = getDateRange()
  const allResults = []

  console.log(`Fetching data for period: ${startTime} to ${endTime}`)

  for (const track of TRACKED_TOPICS) {
    console.log(`  Tracking: ${track.entities} / ${track.topic}`)

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": "cpw-tracker.p.rapidapi.com",
          "x-rapidapi-key": API_KEY,
        },
        body: JSON.stringify({
          entities: track.entities,
          topic: track.topic,
          startTime,
          endTime
        }),
      })

      if (!response.ok) {
        console.warn(`  API returned ${response.status} for ${track.topic}`)
        continue
      }

      const data = await response.json()
      const results = Array.isArray(data) ? data : []

      // Tag each result with its category
      for (const item of results) {
        item._category = track.topic
        item._entities = track.entities
      }

      allResults.push(...results)
      console.log(`  Found ${results.length} results`)
    } catch (err) {
      console.warn(`  Failed: ${err.message}`)
    }
  }

  console.log(`Total: ${allResults.length} events`)
  return allResults
}

async function saveData(data) {
  const sorted = data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

  await mkdir("data", { recursive: true })
  await writeFile("data/events.json", JSON.stringify(sorted, null, 2))

  // Generate summary stats
  const categories = {}
  for (const item of sorted) {
    const cat = item._category || "unknown"
    categories[cat] = (categories[cat] || 0) + 1
  }

  const summary = {
    total_events: sorted.length,
    period: {
      start: sorted.length > 0 ? sorted[sorted.length - 1].timestamp : null,
      end: sorted.length > 0 ? sorted[0].timestamp : null,
    },
    by_category: categories,
    last_updated: new Date().toISOString(),
  }

  await writeFile("data/summary.json", JSON.stringify(summary, null, 2))
  console.log(`Saved ${sorted.length} events + summary`)
}

async function updateData() {
  try {
    const data = await fetchData()
    await saveData(data)
    console.log("Update completed successfully")
  } catch (error) {
    console.error("Update failed:", error.message)
    process.exit(1)
  }
}

updateData()
