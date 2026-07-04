import { NextResponse } from 'next/server';

// Simulating an intermediate Event Store / Queue Service (like Redis or Upstash)
// In a real production app, this would connect to an external Redis instance.
const eventStore: any[] = [];

// Seed a background generator for demonstration (simulating real-time webhooks hitting this endpoint)
// @ts-ignore
if (global.eventGeneratorStarted === undefined) {
  // @ts-ignore
  global.eventGeneratorStarted = true;
  setInterval(() => {
    eventStore.push({
      id: Math.random().toString(36).substring(7),
      type: Math.random() > 0.7 ? 'GOAL' : 'FOUL',
      team: Math.random() > 0.5 ? 'Home' : 'Away',
      player: 'Star Player',
      minute: Math.floor(Math.random() * 90) + 1,
      timestamp: Date.now(), // Instant ingestion time
      description: 'A sudden burst of action on the pitch!',
      color: Math.random() > 0.5 ? '#75fbd9' : '#FF4500' // Visual cue
    });
    // Keep memory clean, store only last 100
    if (eventStore.length > 100) eventStore.shift();
  }, 15000); // 15 seconds interval
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const since = parseInt(searchParams.get('since') || '0', 10);
  const matchId = searchParams.get('matchId') || '0';
  
  // Return events ingested AFTER the `since` timestamp
  const newEvents = eventStore.filter(event => event.timestamp > since);
  
  return NextResponse.json({ events: newEvents });
}

export async function POST(req: Request) {
  const body = await req.json();
  const newEvent = {
    ...body,
    id: Math.random().toString(36).substring(7),
    timestamp: Date.now(),
  };
  eventStore.push(newEvent);
  return NextResponse.json({ success: true, event: newEvent });
}
