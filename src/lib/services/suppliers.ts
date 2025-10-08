import { createClient } from '@/lib/supabase/client'
import { Database } from '@/types/database'

type Supplier = Database['public']['Tables']['suppliers']['Row']
type SupplierInsert = Database['public']['Tables']['suppliers']['Insert']
type SupplierUpdate = Database['public']['Tables']['suppliers']['Update']

export class SupplierService {
  private supabase = createClient()

  async getSuppliers() {
    const { data, error } = await this.supabase
      .from('suppliers')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  }

  async getSupplier(id: string) {
    const { data, error } = await this.supabase
      .from('suppliers')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  }

  async createSupplier(supplier: SupplierInsert) {
    const { data, error } = await this.supabase
      .from('suppliers')
      .insert(supplier)
      .select()
      .single()

    if (error) throw error
    return data
  }

  async updateSupplier(id: string, updates: SupplierUpdate) {
    const { data, error } = await this.supabase
      .from('suppliers')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  }

  async deleteSupplier(id: string) {
    const { error } = await this.supabase
      .from('suppliers')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  async searchSuppliers(query: string) {
    const { data, error } = await this.supabase
      .from('suppliers')
      .select('*')
      .or(`name.ilike.%${query}%,company.ilike.%${query}%,contact_person.ilike.%${query}%`)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  }

  async getSuppliersByService(service: string) {
    const { data, error } = await this.supabase
      .from('suppliers')
      .select('*')
      .contains('services', [service])
      .eq('status', 'active')
      .order('rating', { ascending: false, nullsFirst: false })

    if (error) throw error
    return data
  }

  async getActiveSuppliers() {
    const { data, error } = await this.supabase
      .from('suppliers')
      .select('*')
      .eq('status', 'active')
      .order('name')

    if (error) throw error
    return data
  }
}
