import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { PaymentService } from '@/lib/services/payments'
import { mockPayments } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    // Verificar si Supabase está configurado
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.warn('Supabase not configured, returning mock data')
      return NextResponse.json(mockPayments)
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const pending = searchParams.get('pending')
    const overdue = searchParams.get('overdue')

    const paymentService = new PaymentService()
    let payments

    if (overdue === 'true') {
      payments = await paymentService.getOverduePayments()
    } else if (pending === 'true') {
      payments = await paymentService.getPendingPayments()
    } else if (status) {
      payments = await paymentService.getPaymentsByStatus(status)
    } else {
      payments = await paymentService.getPayments()
    }

    return NextResponse.json(payments)
  } catch (error) {
    console.error('Error fetching payments:', error)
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
    const paymentService = new PaymentService()
    
    const newPayment = await paymentService.createPayment({
      ...body,
      created_by: user.id
    })

    return NextResponse.json(newPayment, { status: 201 })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}

