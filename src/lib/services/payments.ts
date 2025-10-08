import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database'

type Payment = Database['public']['Tables']['payments']['Row']
type PaymentInsert = Database['public']['Tables']['payments']['Insert']
type PaymentUpdate = Database['public']['Tables']['payments']['Update']

export class PaymentService {
  private supabase = createClient()

  async getPayments() {
    const { data, error } = await this.supabase
      .from('payments')
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  }

  async getPayment(id: string) {
    const { data, error } = await this.supabase
      .from('payments')
      .select(`
        *,
        clients (
          id,
          name,
          company,
          email,
          phone
        ),
        events (
          id,
          name,
          event_date,
          location
        )
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  }

  async createPayment(payment: PaymentInsert) {
    const { data, error } = await this.supabase
      .from('payments')
      .insert(payment)
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .single()

    if (error) throw error
    return data
  }

  async updatePayment(id: string, updates: PaymentUpdate) {
    const { data, error } = await this.supabase
      .from('payments')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .single()

    if (error) throw error
    return data
  }

  async deletePayment(id: string) {
    const { error } = await this.supabase
      .from('payments')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  async getPaymentsByStatus(status: string) {
    const { data, error } = await this.supabase
      .from('payments')
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .eq('status', status)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  }

  async getPendingPayments() {
    const { data, error } = await this.supabase
      .from('payments')
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .eq('status', 'pending')
      .order('due_date', { ascending: true })

    if (error) throw error
    return data
  }

  async getOverduePayments() {
    const today = new Date().toISOString().split('T')[0]
    const { data, error } = await this.supabase
      .from('payments')
      .select(`
        *,
        clients (
          id,
          name,
          company
        ),
        events (
          id,
          name,
          event_date
        )
      `)
      .eq('status', 'pending')
      .lt('due_date', today)
      .order('due_date', { ascending: true })

    if (error) throw error
    return data
  }

  async getPaymentStats() {
    const { count: totalPayments, error: totalError } = await this.supabase
      .from('payments')
      .select('*', { count: 'exact', head: true })

    if (totalError) throw totalError

    const { data: completedPayments, error: completedError } = await this.supabase
      .from('payments')
      .select('amount')
      .eq('status', 'completed')

    if (completedError) throw completedError

    const { data: pendingPayments, error: pendingError } = await this.supabase
      .from('payments')
      .select('amount')
      .eq('status', 'pending')

    if (pendingError) throw pendingError

    const totalAmount = completedPayments?.reduce((sum, payment) => sum + payment.amount, 0) || 0
    const pendingAmount = pendingPayments?.reduce((sum, payment) => sum + payment.amount, 0) || 0

    return {
      total: totalPayments || 0,
      completed: completedPayments?.length || 0,
      pending: pendingPayments?.length || 0,
      totalAmount,
      pendingAmount
    }
  }
}
