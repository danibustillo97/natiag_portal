import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database'

type Event = Database['public']['Tables']['events']['Row']
type EventInsert = Database['public']['Tables']['events']['Insert']
type EventUpdate = Database['public']['Tables']['events']['Update']

export class EventService {
  private supabase = createClient()

  async getEvents() {
    const { data, error } = await this.supabase
      .from('events')
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .order('event_date', { ascending: false })

    if (error) throw error
    return data
  }

  async getEvent(id: string) {
    const { data, error } = await this.supabase
      .from('events')
      .select(`
        *,
        clients (
          id,
          name,
          company,
          email,
          phone
        ),
        event_suppliers (
          id,
          service_type,
          cost,
          status,
          suppliers (
            id,
            name,
            company
          )
        )
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  }

  async createEvent(event: EventInsert) {
    const { data, error } = await this.supabase
      .from('events')
      .insert(event)
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .single()

    if (error) throw error
    return data
  }

  async updateEvent(id: string, updates: EventUpdate) {
    const { data, error } = await this.supabase
      .from('events')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .single()

    if (error) throw error
    return data
  }

  async deleteEvent(id: string) {
    const { error } = await this.supabase
      .from('events')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  async getUpcomingEvents() {
    const { data, error } = await this.supabase
      .from('events')
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .gte('event_date', new Date().toISOString().split('T')[0])
      .in('status', ['planning', 'confirmed'])
      .order('event_date', { ascending: true })

    if (error) throw error
    return data
  }

  async getEventsByStatus(status: string) {
    const { data, error } = await this.supabase
      .from('events')
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .eq('status', status)
      .order('event_date', { ascending: false })

    if (error) throw error
    return data
  }

  async searchEvents(query: string) {
    const { data, error } = await this.supabase
      .from('events')
      .select(`
        *,
        clients (
          id,
          name,
          company
        )
      `)
      .or(`name.ilike.%${query}%,location.ilike.%${query}%`)
      .order('event_date', { ascending: false })

    if (error) throw error
    return data
  }

  async getEventStats() {
    const { count: totalEvents, error: totalError } = await this.supabase
      .from('events')
      .select('*', { count: 'exact', head: true })

    if (totalError) throw totalError

    const { count: activeEvents, error: activeError } = await this.supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .in('status', ['planning', 'confirmed', 'in_progress'])

    if (activeError) throw activeError

    const { count: completedEvents, error: completedError } = await this.supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed')

    if (completedError) throw completedError

    return {
      total: totalEvents || 0,
      active: activeEvents || 0,
      completed: completedEvents || 0
    }
  }
}
