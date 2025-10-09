export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'admin' | 'user' | 'manager'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'user' | 'manager'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'user' | 'manager'
          created_at?: string
          updated_at?: string
        }
      }
      clients: {
        Row: {
          id: string
          name: string
          email: string | null
          phone: string | null
          company: string | null
          address: string | null
          city: string | null
          notes: string | null
          status: 'active' | 'inactive' | 'potential'
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          name: string
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          city?: string | null
          notes?: string | null
          status?: 'active' | 'inactive' | 'potential'
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          city?: string | null
          notes?: string | null
          status?: 'active' | 'inactive' | 'potential'
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      events: {
        Row: {
          id: string
          name: string
          description: string | null
          event_date: string
          event_time: string | null
          location: string
          capacity: number | null
          status: 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          event_type: 'concert' | 'corporate' | 'wedding' | 'festival' | 'other'
          budget: number | null
          client_id: string
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          event_date: string
          event_time?: string | null
          location: string
          capacity?: number | null
          status?: 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          event_type?: 'concert' | 'corporate' | 'wedding' | 'festival' | 'other'
          budget?: number | null
          client_id: string
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          event_date?: string
          event_time?: string | null
          location?: string
          capacity?: number | null
          status?: 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
          event_type?: 'concert' | 'corporate' | 'wedding' | 'festival' | 'other'
          budget?: number | null
          client_id?: string
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      suppliers: {
        Row: {
          id: string
          name: string
          contact_person: string | null
          email: string | null
          phone: string | null
          company: string | null
          address: string | null
          city: string | null
          services: string[] | null
          rating: number | null
          notes: string | null
          status: 'active' | 'inactive'
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          name: string
          contact_person?: string | null
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          city?: string | null
          services?: string[] | null
          rating?: number | null
          notes?: string | null
          status?: 'active' | 'inactive'
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          name?: string
          contact_person?: string | null
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          city?: string | null
          services?: string[] | null
          rating?: number | null
          notes?: string | null
          status?: 'active' | 'inactive'
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      payments: {
        Row: {
          id: string
          amount: number
          currency: string
          payment_method: 'cash' | 'transfer' | 'card' | 'check'
          status: 'pending' | 'completed' | 'failed' | 'refunded'
          payment_date: string | null
          due_date: string | null
          description: string | null
          event_id: string | null
          client_id: string
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          amount: number
          currency?: string
          payment_method?: 'cash' | 'transfer' | 'card' | 'check'
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          payment_date?: string | null
          due_date?: string | null
          description?: string | null
          event_id?: string | null
          client_id: string
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          amount?: number
          currency?: string
          payment_method?: 'cash' | 'transfer' | 'card' | 'check'
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          payment_date?: string | null
          due_date?: string | null
          description?: string | null
          event_id?: string | null
          client_id?: string
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      event_suppliers: {
        Row: {
          id: string
          event_id: string
          supplier_id: string
          service_type: string
          cost: number | null
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          supplier_id: string
          service_type: string
          cost?: number | null
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          supplier_id?: string
          service_type?: string
          cost?: number | null
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

