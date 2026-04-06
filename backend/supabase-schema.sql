-- Supabase schema for Mass Intentions Platform

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Mass Intentions table
CREATE TABLE IF NOT EXISTS mass_intentions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    intention_type VARCHAR(50) NOT NULL CHECK (intention_type IN ('deceased', 'thanksgiving', 'sick', 'other')),
    intention_names TEXT NOT NULL,
    requested_date TIMESTAMP,
    offering_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'validated', 'celebrated')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    mass_intention_id UUID NOT NULL REFERENCES mass_intentions(id) ON DELETE CASCADE,
    stripe_payment_intent_id VARCHAR(255),
    naboo_pay_order_id VARCHAR(255),
    amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'succeeded', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_mass_intentions_status ON mass_intentions(status);
CREATE INDEX IF NOT EXISTS idx_mass_intentions_created_at ON mass_intentions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_mass_intention_id ON payments(mass_intention_id);
CREATE INDEX IF NOT EXISTS idx_payments_naboo_pay_order_id ON payments(naboo_pay_order_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);

-- Add payment_id column to mass_intentions after payments table is created
ALTER TABLE mass_intentions 
ADD COLUMN IF NOT EXISTS payment_id UUID REFERENCES payments(id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_mass_intentions_updated_at 
    BEFORE UPDATE ON mass_intentions 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at 
    BEFORE UPDATE ON payments 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admins_updated_at 
    BEFORE UPDATE ON admins 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
-- Enable RLS on all tables
ALTER TABLE mass_intentions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Public policies (for demo purposes - adjust for production)
-- Allow public read access to mass intentions (you might want to restrict this)
CREATE POLICY "Public read access to mass intentions" ON mass_intentions
    FOR SELECT USING (true);

-- Allow public insert access to mass intentions (for creating new intentions)
CREATE POLICY "Public insert access to mass intentions" ON mass_intentions
    FOR INSERT WITH CHECK (true);

-- Allow public read access to payments (you might want to restrict this)
CREATE POLICY "Public read access to payments" ON payments
    FOR SELECT USING (true);

-- Allow public insert access to payments (for creating new payments)
CREATE POLICY "Public insert access to payments" ON payments
    FOR INSERT WITH CHECK (true);

-- Admins should be more restricted - only authenticated admins can access
CREATE POLICY "Admins full access to admins table" ON admins
    FOR ALL USING (auth.role() = 'authenticated');

-- Insert a default admin user (password: admin123)
-- In production, you should create this through a secure method
INSERT INTO admins (username, email, password_hash) 
VALUES ('admin', 'admin@saint-pierre.org', '$2b$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ')
ON CONFLICT (email) DO NOTHING;
