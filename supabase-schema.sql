-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user', 'manager')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  address TEXT,
  city TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'potential')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TIME,
  location TEXT NOT NULL,
  capacity INTEGER,
  status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'confirmed', 'in_progress', 'completed', 'cancelled')),
  event_type TEXT DEFAULT 'other' CHECK (event_type IN ('concert', 'corporate', 'wedding', 'festival', 'other')),
  budget DECIMAL(10,2),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE
);

-- Create suppliers table
CREATE TABLE IF NOT EXISTS suppliers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  contact_person TEXT,
  email TEXT,
  phone TEXT,
  company TEXT,
  address TEXT,
  city TEXT,
  services TEXT[],
  rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
  notes TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  payment_method TEXT DEFAULT 'transfer' CHECK (payment_method IN ('cash', 'transfer', 'card', 'check')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  payment_date DATE,
  due_date DATE,
  description TEXT,
  event_id UUID REFERENCES events(id) ON DELETE SET NULL,
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE
);

-- Create event_suppliers junction table
CREATE TABLE IF NOT EXISTS event_suppliers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  supplier_id UUID REFERENCES suppliers(id) ON DELETE CASCADE,
  service_type TEXT NOT NULL,
  cost DECIMAL(10,2),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(event_id, supplier_id, service_type)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_clients_created_by ON clients(created_by);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);
CREATE INDEX IF NOT EXISTS idx_events_client_id ON events(client_id);
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_events_created_by ON events(created_by);
CREATE INDEX IF NOT EXISTS idx_suppliers_status ON suppliers(status);
CREATE INDEX IF NOT EXISTS idx_suppliers_created_by ON suppliers(created_by);
CREATE INDEX IF NOT EXISTS idx_payments_client_id ON payments(client_id);
CREATE INDEX IF NOT EXISTS idx_payments_event_id ON payments(event_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_created_by ON payments(created_by);
CREATE INDEX IF NOT EXISTS idx_event_suppliers_event_id ON event_suppliers(event_id);
CREATE INDEX IF NOT EXISTS idx_event_suppliers_supplier_id ON event_suppliers(supplier_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_event_suppliers_updated_at BEFORE UPDATE ON event_suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_suppliers ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Clients policies
CREATE POLICY "Users can view all clients" ON clients FOR SELECT USING (true);
CREATE POLICY "Users can insert clients" ON clients FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Users can update clients" ON clients FOR UPDATE USING (auth.uid() = created_by);
CREATE POLICY "Users can delete clients" ON clients FOR DELETE USING (auth.uid() = created_by);

-- Events policies
CREATE POLICY "Users can view all events" ON events FOR SELECT USING (true);
CREATE POLICY "Users can insert events" ON events FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Users can update events" ON events FOR UPDATE USING (auth.uid() = created_by);
CREATE POLICY "Users can delete events" ON events FOR DELETE USING (auth.uid() = created_by);

-- Suppliers policies
CREATE POLICY "Users can view all suppliers" ON suppliers FOR SELECT USING (true);
CREATE POLICY "Users can insert suppliers" ON suppliers FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Users can update suppliers" ON suppliers FOR UPDATE USING (auth.uid() = created_by);
CREATE POLICY "Users can delete suppliers" ON suppliers FOR DELETE USING (auth.uid() = created_by);

-- Payments policies
CREATE POLICY "Users can view all payments" ON payments FOR SELECT USING (true);
CREATE POLICY "Users can insert payments" ON payments FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Users can update payments" ON payments FOR UPDATE USING (auth.uid() = created_by);
CREATE POLICY "Users can delete payments" ON payments FOR DELETE USING (auth.uid() = created_by);

-- Event suppliers policies
CREATE POLICY "Users can view all event suppliers" ON event_suppliers FOR SELECT USING (true);
CREATE POLICY "Users can insert event suppliers" ON event_suppliers FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update event suppliers" ON event_suppliers FOR UPDATE USING (true);
CREATE POLICY "Users can delete event suppliers" ON event_suppliers FOR DELETE USING (true);

-- Insert sample data
INSERT INTO clients (name, email, phone, company, city, status, created_by) VALUES
('Eventos Premium S.A.S', 'contacto@eventospremium.com', '+57 300 123 4567', 'Eventos Premium S.A.S', 'Barranquilla', 'active', (SELECT id FROM profiles LIMIT 1)),
('Hospital Central', 'eventos@hospitalcentral.com', '+57 5 345 6789', 'Hospital Central', 'Barranquilla', 'active', (SELECT id FROM profiles LIMIT 1)),
('Federación Deportiva', 'eventos@federacion.com', '+57 5 234 5678', 'Federación Deportiva del Atlántico', 'Barranquilla', 'active', (SELECT id FROM profiles LIMIT 1)),
('Hacienda Los Robles', 'eventos@hacienda.com', '+57 300 987 6543', 'Hacienda Los Robles', 'Puerto Colombia', 'active', (SELECT id FROM profiles LIMIT 1))
ON CONFLICT DO NOTHING;

INSERT INTO suppliers (name, contact_person, email, phone, company, services, rating, status, created_by) VALUES
('Iluminación Profesional S.L', 'Carlos Mendoza', 'carlos@iluminacion.com', '+57 300 111 2222', 'Iluminación Profesional S.L', ARRAY['iluminación', 'led', 'efectos'], 4.5, 'active', (SELECT id FROM profiles LIMIT 1)),
('Audio Systems Colombia', 'María González', 'maria@audio.com', '+57 300 333 4444', 'Audio Systems Colombia', ARRAY['sonido', 'audio', 'micrófonos'], 4.8, 'active', (SELECT id FROM profiles LIMIT 1)),
('Logística Integral', 'Roberto Silva', 'roberto@logistica.com', '+57 300 555 6666', 'Logística Integral S.A.S', ARRAY['logística', 'transporte', 'montaje'], 4.2, 'active', (SELECT id FROM profiles LIMIT 1))
ON CONFLICT DO NOTHING;

