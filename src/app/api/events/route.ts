import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { EventService } from '@/lib/services/events'
import { mockEvents } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    // Verificar si Supabase está configurado
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn('Supabase not configured, returning mock data')
      const { searchParams } = new URL(request.url)
      const upcoming = searchParams.get('upcoming')
      
      if (upcoming === 'true') {
        const today = new Date()
        const upcomingEvents = mockEvents.filter(event => 
          new Date(event.event_date) >= today && 
          ['planning', 'confirmed'].includes(event.status)
        )
        return NextResponse.json(upcomingEvents)
      }
      
      return NextResponse.json(mockEvents)
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const upcoming = searchParams.get('upcoming')

    const eventService = new EventService()
    let events

    if (upcoming === 'true') {
      events = await eventService.getUpcomingEvents()
    } else if (status) {
      events = await eventService.getEventsByStatus(status)
    } else {
      events = await eventService.getEvents()
    }

    return NextResponse.json(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    // Devolver array vacío en lugar de error para evitar crashes
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const eventService = new EventService()
    
    const newEvent = await eventService.createEvent({
      ...body,
      created_by: user.id
    })

    return NextResponse.json(newEvent, { status: 201 })
  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    )
  }
}

