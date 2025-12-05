-- Create products table for the catalog
CREATE TABLE public.products (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'hidden')),
    seller_id UUID,
    seller_name TEXT,
    images TEXT[],
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- For admin dashboard, allow public read access (admins can view all products)
CREATE POLICY "Allow public read access to products"
ON public.products
FOR SELECT
USING (true);

-- Allow public insert for now (will be restricted with auth later)
CREATE POLICY "Allow public insert to products"
ON public.products
FOR INSERT
WITH CHECK (true);

-- Allow public update for now
CREATE POLICY "Allow public update to products"
ON public.products
FOR UPDATE
USING (true);

-- Allow public delete for now
CREATE POLICY "Allow public delete to products"
ON public.products
FOR DELETE
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample products
INSERT INTO public.products (name, description, category, price, stock, status, seller_name, images) VALUES
('Handwoven Silk Saree', 'Traditional handwoven silk saree with intricate patterns', 'Textiles', 2500.00, 15, 'approved', 'Lakshmi Artisans', ARRAY['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400']),
('Brass Decorative Lamp', 'Handcrafted brass lamp with traditional motifs', 'Home Decor', 850.00, 25, 'approved', 'Kumar Metalworks', ARRAY['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400']),
('Terracotta Pot Set', 'Set of 5 hand-painted terracotta pots', 'Pottery', 450.00, 40, 'approved', 'Clay Creations', ARRAY['https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400']),
('Wooden Carved Elephant', 'Intricately carved wooden elephant statue', 'Wood Crafts', 1200.00, 10, 'pending', 'Rajesh Woodworks', ARRAY['https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400']),
('Embroidered Cushion Covers', 'Set of 2 hand-embroidered cushion covers', 'Textiles', 350.00, 50, 'approved', 'Stitch & Style', ARRAY['https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400']),
('Silver Anklet Pair', 'Traditional silver anklets with bells', 'Jewelry', 1800.00, 20, 'approved', 'Silver Traditions', ARRAY['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400']),
('Bamboo Basket Set', 'Eco-friendly bamboo storage baskets', 'Home Decor', 550.00, 35, 'rejected', 'Green Crafts', ARRAY['https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=400']),
('Marble Inlay Box', 'Decorative marble box with semi-precious stone inlay', 'Home Decor', 2200.00, 8, 'approved', 'Stone Art Studio', ARRAY['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400']);