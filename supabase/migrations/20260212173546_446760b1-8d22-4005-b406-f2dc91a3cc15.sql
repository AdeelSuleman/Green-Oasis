
-- Create bookings table for form submissions
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public contact form)
CREATE POLICY "Anyone can insert bookings"
  ON public.bookings
  FOR INSERT
  WITH CHECK (true);

-- Only authenticated/admin can read bookings
CREATE POLICY "Authenticated users can view bookings"
  ON public.bookings
  FOR SELECT
  USING (auth.role() = 'authenticated');
