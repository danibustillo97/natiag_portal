import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { SupplierService } from '@/lib/services/suppliers'
import { mockSuppliers } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    // Verificar si Supabase está configurado
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn('Supabase not configured, returning mock data')
      return NextResponse.json(mockSuppliers)
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const service = searchParams.get('service')

    const supplierService = new SupplierService()
    let suppliers

    if (service) {
      suppliers = await supplierService.getSuppliersByService(service)
    } else if (status) {
      // Filtrar por status usando el método getActiveSuppliers o getSuppliers
      const allSuppliers = await supplierService.getSuppliers()
      suppliers = allSuppliers.filter(supplier => supplier.status === status)
    } else {
      suppliers = await supplierService.getSuppliers()
    }

    return NextResponse.json(suppliers)
  } catch (error) {
    console.error('Error fetching suppliers:', error)
    // Devolver array vacío en lugar de error para evitar crashes
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verificar si Supabase está configurado
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn('Supabase not configured, cannot create supplier')
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const supplierService = new SupplierService()
    
    const newSupplier = await supplierService.createSupplier({
      ...body,
      created_by: user.id
    })

    return NextResponse.json(newSupplier, { status: 201 })
  } catch (error) {
    console.error('Error creating supplier:', error)
    return NextResponse.json(
      { error: 'Failed to create supplier' },
      { status: 500 }
    )
  }
}