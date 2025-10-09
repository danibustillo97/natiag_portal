// N8N Integration for Smart Responses
// This file contains the logic for sending data to n8n workflows

interface N8NWebhookData {
  type: 'contact' | 'quote' | 'event' | 'intelligence';
  data: any;
  userBehavior?: {
    timeOnSite: number;
    sectionsVisited: string[];
    deviceType: string;
    interestLevel: string;
  };
  timestamp: string;
  source: 'web' | 'mobile';
}

export class N8NIntegration {
  private static instance: N8NIntegration;
  private webhookUrls: {
    contact: string;
    quote: string;
    event: string;
    intelligence: string;
  };

  private constructor() {
    // Configurar URLs de webhooks de n8n
    this.webhookUrls = {
      contact: process.env.NEXT_PUBLIC_N8N_CONTACT_WEBHOOK || '/api/n8n/contact',
      quote: process.env.NEXT_PUBLIC_N8N_QUOTE_WEBHOOK || '/api/n8n/quote',
      event: process.env.NEXT_PUBLIC_N8N_EVENT_WEBHOOK || '/api/n8n/event',
      intelligence: process.env.NEXT_PUBLIC_N8N_INTELLIGENCE_WEBHOOK || '/api/n8n/intelligence'
    };
  }

  public static getInstance(): N8NIntegration {
    if (!N8NIntegration.instance) {
      N8NIntegration.instance = new N8NIntegration();
    }
    return N8NIntegration.instance;
  }

  // Enviar datos de contacto inteligente
  async sendContactData(data: any, userBehavior?: any): Promise<boolean> {
    try {
      const payload: N8NWebhookData = {
        type: 'contact',
        data: {
          ...data,
          priority: this.calculatePriority(userBehavior),
          expectedResponse: this.generateExpectedResponse(data, userBehavior),
          suggestedActions: this.generateSuggestedActions(data, userBehavior)
        },
        userBehavior,
        timestamp: new Date().toISOString(),
        source: userBehavior?.deviceType === 'mobile' ? 'mobile' : 'web'
      };

      const response = await fetch(this.webhookUrls.contact, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      return response.ok;
    } catch (error) {
      console.error('Error sending contact data to n8n:', error);
      return false;
    }
  }

  // Enviar solicitud de cotización
  async sendQuoteRequest(data: any, userBehavior?: any): Promise<boolean> {
    try {
      const payload: N8NWebhookData = {
        type: 'quote',
        data: {
          ...data,
          estimatedValue: this.estimateQuoteValue(data),
          complexity: this.assessComplexity(data),
          urgency: this.assessUrgency(userBehavior),
          recommendedServices: this.recommendServices(data)
        },
        userBehavior,
        timestamp: new Date().toISOString(),
        source: userBehavior?.deviceType === 'mobile' ? 'mobile' : 'web'
      };

      const response = await fetch(this.webhookUrls.quote, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      return response.ok;
    } catch (error) {
      console.error('Error sending quote request to n8n:', error);
      return false;
    }
  }

  // Enviar datos de evento
  async sendEventData(data: any, userBehavior?: any): Promise<boolean> {
    try {
      const payload: N8NWebhookData = {
        type: 'event',
        data: {
          ...data,
          powerEstimation: this.estimatePowerRequirements(data),
          riskAssessment: this.assessEventRisks(data),
          resourceRequirements: this.calculateResourceRequirements(data),
          timeline: this.generateTimeline(data)
        },
        userBehavior,
        timestamp: new Date().toISOString(),
        source: userBehavior?.deviceType === 'mobile' ? 'mobile' : 'web'
      };

      const response = await fetch(this.webhookUrls.event, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      return response.ok;
    } catch (error) {
      console.error('Error sending event data to n8n:', error);
      return false;
    }
  }

  // Enviar datos de inteligencia de usuario
  async sendIntelligenceData(userBehavior: any): Promise<boolean> {
    try {
      const payload: N8NWebhookData = {
        type: 'intelligence',
        data: {
          behaviorPattern: userBehavior,
          insights: this.generateInsights(userBehavior),
          recommendations: this.generateRecommendations(userBehavior),
          nextActions: this.suggestNextActions(userBehavior)
        },
        userBehavior,
        timestamp: new Date().toISOString(),
        source: userBehavior?.deviceType === 'mobile' ? 'mobile' : 'web'
      };

      const response = await fetch(this.webhookUrls.intelligence, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      return response.ok;
    } catch (error) {
      console.error('Error sending intelligence data to n8n:', error);
      return false;
    }
  }

  // Métodos de análisis inteligente
  private calculatePriority(userBehavior?: any): 'low' | 'medium' | 'high' | 'urgent' {
    if (!userBehavior) return 'medium';
    
    if (userBehavior.interestLevel === 'very-high' && userBehavior.timeOnSite > 300) return 'urgent';
    if (userBehavior.interestLevel === 'high' || userBehavior.timeOnSite > 120) return 'high';
    if (userBehavior.interestLevel === 'medium' || userBehavior.timeOnSite > 60) return 'medium';
    return 'low';
  }

  private generateExpectedResponse(data: any, userBehavior?: any): string {
    const timeOnSite = userBehavior?.timeOnSite || 0;
    const interestLevel = userBehavior?.interestLevel || 'low';
    
    if (interestLevel === 'very-high' || timeOnSite > 300) {
      return 'Respuesta inmediata requerida - Cliente muy interesado';
    } else if (interestLevel === 'high' || timeOnSite > 120) {
      return 'Respuesta en menos de 2 horas';
    } else if (interestLevel === 'medium') {
      return 'Respuesta en menos de 24 horas';
    }
    return 'Respuesta estándar en 24-48 horas';
  }

  private generateSuggestedActions(data: any, userBehavior?: any): string[] {
    const actions = [];
    
    if (userBehavior?.interestLevel === 'high') {
      actions.push('Llamada telefónica inmediata');
      actions.push('Envío de propuesta personalizada');
    }
    
    if (data.eventType === 'Carnaval' || data.eventType === 'Concierto') {
      actions.push('Consulta con equipo especializado en eventos masivos');
      actions.push('Visita técnica al sitio');
    }
    
    if (userBehavior?.deviceType === 'mobile') {
      actions.push('Contacto preferiblemente por WhatsApp');
    }
    
    return actions;
  }

  private estimateQuoteValue(data: any): string {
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

  private assessComplexity(data: any): 'simple' | 'medium' | 'complex' {
    const attendees = parseInt(data.attendees) || 0;
    const eventType = data.eventType?.toLowerCase() || '';
    
    if (eventType.includes('carnaval') || attendees > 50000) return 'complex';
    if (attendees > 5000 || eventType.includes('concierto')) return 'medium';
    return 'simple';
  }

  private assessUrgency(userBehavior?: any): 'low' | 'medium' | 'high' | 'urgent' {
    if (!userBehavior) return 'medium';
    
    const timeOnSite = userBehavior.timeOnSite;
    const sectionsVisited = userBehavior.sectionsVisited?.length || 0;
    
    if (timeOnSite > 300 && sectionsVisited > 3) return 'urgent';
    if (timeOnSite > 180 && sectionsVisited > 2) return 'high';
    if (timeOnSite > 60) return 'medium';
    return 'low';
  }

  private recommendServices(data: any): string[] {
    const recommendations = [];
    const eventType = data.eventType?.toLowerCase() || '';
    const attendees = parseInt(data.attendees) || 0;
    
    if (eventType.includes('carnaval')) {
      recommendations.push('Suministro eléctrico 24/7');
      recommendations.push('Plantas eléctricas móviles');
      recommendations.push('Iluminación especializada');
      recommendations.push('Monitoreo continuo');
    } else if (eventType.includes('concierto')) {
      recommendations.push('Suministro eléctrico para sonido');
      recommendations.push('Iluminación LED profesional');
      recommendations.push('Backup de emergencia');
    } else if (attendees > 10000) {
      recommendations.push('Infraestructura eléctrica robusta');
      recommendations.push('Múltiples puntos de distribución');
      recommendations.push('Sistema de respaldo');
    }
    
    return recommendations;
  }

  private estimatePowerRequirements(data: any): string {
    const attendees = parseInt(data.attendees) || 0;
    const eventType = data.eventType?.toLowerCase() || '';
    
    if (eventType.includes('carnaval')) {
      return '500-1000 KW - Evento masivo de varios días';
    } else if (eventType.includes('concierto')) {
      return `${Math.ceil(attendees * 0.1)}-${Math.ceil(attendees * 0.2)} KW - Concierto con sonido e iluminación`;
    } else if (attendees > 10000) {
      return `${Math.ceil(attendees * 0.05)}-${Math.ceil(attendees * 0.1)} KW - Evento masivo`;
    }
    return `${Math.ceil(attendees * 0.02)}-${Math.ceil(attendees * 0.05)} KW - Evento estándar`;
  }

  private assessEventRisks(data: any): string[] {
    const risks = [];
    const attendees = parseInt(data.attendees) || 0;
    const eventType = data.eventType?.toLowerCase() || '';
    
    if (attendees > 50000) risks.push('Alto riesgo por concentración masiva');
    if (eventType.includes('carnaval')) risks.push('Evento de múltiples días - riesgo de fatiga de equipos');
    if (eventType.includes('concierto')) risks.push('Alta demanda de energía para sonido e iluminación');
    
    return risks.length > 0 ? risks : ['Riesgo estándar - Evento controlado'];
  }

  private calculateResourceRequirements(data: any): string[] {
    const requirements = [];
    const attendees = parseInt(data.attendees) || 0;
    
    if (attendees > 10000) {
      requirements.push('Equipo técnico especializado (5-10 personas)');
      requirements.push('Plantas eléctricas de respaldo');
      requirements.push('Monitoreo 24/7 durante el evento');
    } else if (attendees > 1000) {
      requirements.push('Equipo técnico (2-5 personas)');
      requirements.push('Sistema de respaldo');
    } else {
      requirements.push('Equipo técnico básico (1-2 personas)');
    }
    
    return requirements;
  }

  private generateTimeline(data: any): string {
    const eventType = data.eventType?.toLowerCase() || '';
    const attendees = parseInt(data.attendees) || 0;
    
    if (eventType.includes('carnaval')) {
      return '4-6 semanas de planificación, 4 días de ejecución';
    } else if (attendees > 10000) {
      return '3-4 semanas de planificación, 1-2 días de ejecución';
    } else if (attendees > 1000) {
      return '2-3 semanas de planificación, 1 día de ejecución';
    }
    return '1-2 semanas de planificación, medio día de ejecución';
  }

  private generateInsights(userBehavior: any): string[] {
    const insights = [];
    
    if (userBehavior.timeOnSite > 300) {
      insights.push('Usuario altamente comprometido - tiempo extenso en sitio');
    }
    
    if (userBehavior.sectionsVisited?.length > 3) {
      insights.push('Usuario explorador - revisó múltiples secciones');
    }
    
    if (userBehavior.interestLevel === 'very-high') {
      insights.push('Alto nivel de interés - cliente potencial de alto valor');
    }
    
    return insights;
  }

  private generateRecommendations(userBehavior: any): string[] {
    const recommendations = [];
    
    if (userBehavior.interestLevel === 'high' || userBehavior.interestLevel === 'very-high') {
      recommendations.push('Contacto prioritario inmediato');
      recommendations.push('Proposal personalizada');
    }
    
    if (userBehavior.deviceType === 'mobile') {
      recommendations.push('Comunicación preferiblemente por WhatsApp');
    }
    
    if (userBehavior.timeOnSite > 120) {
      recommendations.push('Seguimiento con información adicional');
    }
    
    return recommendations;
  }

  private suggestNextActions(userBehavior: any): string[] {
    const actions = [];
    
    if (userBehavior.interestLevel === 'very-high') {
      actions.push('Llamada telefónica en menos de 30 minutos');
      actions.push('Envío de información detallada por email');
    } else if (userBehavior.interestLevel === 'high') {
      actions.push('Contacto en menos de 2 horas');
      actions.push('Envío de propuesta preliminar');
    }
    
    return actions;
  }
}

// Función helper para usar la integración
export const n8n = N8NIntegration.getInstance();
