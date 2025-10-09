// Datos de prueba para el sistema
export const mockEvents = [
  {
    id: "1",
    name: "Concierto de Rock - Festival Primavera",
    description: "Gran concierto de rock con múltiples bandas en el festival de primavera",
    event_date: "2024-03-15",
    event_time: "20:00",
    location: "Estadio Nacional",
    capacity: 5000,
    status: "confirmed",
    event_type: "concert",
    budget: 50000,
    client_id: "1",
    clients: {
      id: "1",
      name: "Festival Productions",
      company: "Festival Corp"
    },
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: "2",
    name: "Evento Corporativo - Lanzamiento Producto",
    description: "Lanzamiento del nuevo producto de la empresa con presentación y networking",
    event_date: "2024-02-28",
    event_time: "18:30",
    location: "Hotel Marriott",
    capacity: 200,
    status: "planning",
    event_type: "corporate",
    budget: 15000,
    client_id: "2",
    clients: {
      id: "2",
      name: "Tech Solutions Inc",
      company: "Tech Solutions Inc"
    },
    created_at: "2024-01-10T14:30:00Z",
    updated_at: "2024-01-10T14:30:00Z"
  },
  {
    id: "3",
    name: "Boda Premium - María y Carlos",
    description: "Boda de lujo con ceremonia al aire libre y recepción en salón elegante",
    event_date: "2024-04-20",
    event_time: "16:00",
    location: "Hacienda San José",
    capacity: 150,
    status: "confirmed",
    event_type: "wedding",
    budget: 25000,
    client_id: "3",
    clients: {
      id: "3",
      name: "María González",
      company: null
    },
    created_at: "2024-01-05T09:15:00Z",
    updated_at: "2024-01-05T09:15:00Z"
  },
  {
    id: "4",
    name: "Festival de Música Electrónica",
    description: "Festival de música electrónica con DJs internacionales",
    event_date: "2024-05-10",
    event_time: "22:00",
    location: "Parque Central",
    capacity: 10000,
    status: "planning",
    event_type: "festival",
    budget: 100000,
    client_id: "4",
    clients: {
      id: "4",
      name: "Electronic Events",
      company: "Electronic Events LLC"
    },
    created_at: "2024-01-20T16:45:00Z",
    updated_at: "2024-01-20T16:45:00Z"
  }
];

export const mockClients = [
  {
    id: "1",
    name: "Festival Productions",
    email: "contacto@festivalprod.com",
    phone: "+1-555-0101",
    company: "Festival Corp",
    address: "123 Music Street, Los Angeles, CA",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "2",
    name: "Tech Solutions Inc",
    email: "events@techsolutions.com",
    phone: "+1-555-0102",
    company: "Tech Solutions Inc",
    address: "456 Tech Avenue, San Francisco, CA",
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z"
  },
  {
    id: "3",
    name: "María González",
    email: "maria.gonzalez@email.com",
    phone: "+1-555-0103",
    company: null,
    address: "789 Wedding Lane, Miami, FL",
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z"
  },
  {
    id: "4",
    name: "Electronic Events",
    email: "info@electronicevents.com",
    phone: "+1-555-0104",
    company: "Electronic Events LLC",
    address: "321 Beat Street, New York, NY",
    created_at: "2024-01-04T00:00:00Z",
    updated_at: "2024-01-04T00:00:00Z"
  }
];

export const mockPayments = [
  {
    id: "1",
    amount: 15000,
    status: "completed",
    payment_method: "bank_transfer",
    payment_date: "2024-01-15T10:00:00Z",
    client_id: "1",
    event_id: "1",
    clients: {
      id: "1",
      name: "Festival Productions",
      company: "Festival Corp"
    },
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z"
  },
  {
    id: "2",
    amount: 5000,
    status: "pending",
    payment_method: "credit_card",
    payment_date: null,
    client_id: "2",
    event_id: "2",
    clients: {
      id: "2",
      name: "Tech Solutions Inc",
      company: "Tech Solutions Inc"
    },
    created_at: "2024-01-20T14:30:00Z",
    updated_at: "2024-01-20T14:30:00Z"
  },
  {
    id: "3",
    amount: 8000,
    status: "completed",
    payment_method: "check",
    payment_date: "2024-01-25T09:15:00Z",
    client_id: "3",
    event_id: "3",
    clients: {
      id: "3",
      name: "María González",
      company: null
    },
    created_at: "2024-01-25T09:15:00Z",
    updated_at: "2024-01-25T09:15:00Z"
  },
  {
    id: "4",
    amount: 25000,
    status: "pending",
    payment_method: "bank_transfer",
    payment_date: null,
    client_id: "4",
    event_id: "4",
    clients: {
      id: "4",
      name: "Electronic Events",
      company: "Electronic Events LLC"
    },
    created_at: "2024-01-30T16:45:00Z",
    updated_at: "2024-01-30T16:45:00Z"
  }
];

export const mockSuppliers = [
  {
    id: "1",
    name: "Sound & Light Pro",
    contact_person: "Juan Pérez",
    email: "juan@soundlightpro.com",
    phone: "+1-555-0201",
    services: ["Sonido", "Iluminación"],
    rating: 4.8,
    status: "active",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "2",
    name: "Catering Elite",
    contact_person: "Ana Martínez",
    email: "ana@cateringelite.com",
    phone: "+1-555-0202",
    services: ["Catering", "Servicio de Mesa"],
    rating: 4.9,
    status: "active",
    created_at: "2024-01-02T00:00:00Z",
    updated_at: "2024-01-02T00:00:00Z"
  },
  {
    id: "3",
    name: "Security Solutions",
    contact_person: "Carlos Rodríguez",
    email: "carlos@securitysolutions.com",
    phone: "+1-555-0203",
    services: ["Seguridad", "Control de Acceso"],
    rating: 4.7,
    status: "active",
    created_at: "2024-01-03T00:00:00Z",
    updated_at: "2024-01-03T00:00:00Z"
  }
];

