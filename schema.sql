-- Create the 'stores' table
CREATE TABLE stores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    logo_url TEXT,
    owner_id UUID REFERENCES auth.users(id)
);

-- Create the 'promotions' table
CREATE TABLE promotions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    store_id UUID REFERENCES stores(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    original_price NUMERIC(10, 2),
    promotional_price NUMERIC(10, 2) NOT NULL,
    expiration_date DATE,
    image_url TEXT
);

-- Enable Row Level Security (RLS) for both tables
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;

-- Create policies for 'stores'
-- 1. Allow owners to select their own store
CREATE POLICY "Allow owners to select their own store"
ON stores FOR SELECT
USING (auth.uid() = owner_id);

-- 2. Allow owners to insert their own store
CREATE POLICY "Allow owners to insert their own store"
ON stores FOR INSERT
WITH CHECK (auth.uid() = owner_id);

-- 3. Allow owners to update their own store
CREATE POLICY "Allow owners to update their own store"
ON stores FOR UPDATE
USING (auth.uid() = owner_id);


-- Create policies for 'promotions'
-- 1. Allow public read access to all promotions
CREATE POLICY "Allow public read access to all promotions"
ON promotions FOR SELECT
USING (true);

-- 2. Allow owners to insert promotions for their store
CREATE POLICY "Allow owners to insert promotions for their store"
ON promotions FOR INSERT
WITH CHECK (auth.uid() = (SELECT owner_id FROM stores WHERE id = store_id));

-- 3. Allow owners to update promotions for their store
CREATE POLICY "Allow owners to update promotions for their store"
ON promotions FOR UPDATE
USING (auth.uid() = (SELECT owner_id FROM stores WHERE id = store_id));

-- 4. Allow owners to delete promotions for their store
CREATE POLICY "Allow owners to delete promotions for their store"
ON promotions FOR DELETE
USING (auth.uid() = (SELECT owner_id FROM stores WHERE id = store_id));