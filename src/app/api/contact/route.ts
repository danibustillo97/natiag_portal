import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validar datos requeridos
    const requiredFields = ['name', 'email', 'eventType', 'date', 'location', 'attendees'];
    const missingFields = requiredFields.filter(field => !body[field]?.trim());
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Campos requeridos faltantes: ${missingFields.join(', ')}` },
        { status: 400 }
      );
    }

    // Procesar datos
    const contactData = {
      ...body,
      id: `contact_${Date.now()}`,
      status: 'new',
      priority: calculatePriority(body),
      estimatedValue: estimateValue(body),
      createdAt: new Date().toISOString()
    };

    // Aquí puedes:
    // 1. Guardar en base de datos
    // 2. Enviar a n8n
    // 3. Enviar email
    // 4. Notificar por WhatsApp
    
    console.log('Nueva cotización recibida:', contactData);

    // Simular guardado exitoso
    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json({
      success: true,
      message: 'Cotización enviada exitosamente',
      data: {
        id: contactData.id,
        estimatedResponseTime: getEstimatedResponseTime(contactData.priority)
      }
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

function calculatePriority(data: any): 'low' | 'medium' | 'high' | 'urgent' {
  const attendees = parseInt(data.attendees) || 0;
  const eventType = data.eventType?.toLowerCase() || '';
  const budget = data.budget?.toLowerCase() || '';
  
  if (eventType.includes('carnaval') || attendees > 50000) return 'urgent';
  if (attendees > 10000 || budget.includes('más de')) return 'high';
  if (attendees > 1000) return 'medium';
  return 'low';
}

function estimateValue(data: any): string {
  const attendees = parseInt(data.attendees) || 0;
  const eventType = data.eventType?.toLowerCase() || '';
  
  if (eventType.includes('carnaval')) {
    return 'Alto valor - Evento masivo de varios días';
  } else if (attendees > 10000) {
    return 'Alto valor - Evento masivo';
  } else if (attendees > 1000) {
    return 'Medio valor - Evento mediano';
  }
  return 'Valor estándar - Evento pequeño';
}

function getEstimatedResponseTime(priority: string): string {
  switch (priority) {
    case 'urgent': return 'Menos de 30 minutos';
    case 'high': return 'Menos de 2 horas';
    case 'medium': return 'Menos de 24 horas';
    default: return '24-48 horas';
  }
}
