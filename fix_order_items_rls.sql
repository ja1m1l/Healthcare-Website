-- Drop existing policies for order_items table (if any)
DROP POLICY IF EXISTS "Users can view their own order items" ON order_items;
DROP POLICY IF EXISTS "Users can insert order items" ON order_items;
DROP POLICY IF EXISTS "Admins have full access to order_items" ON order_items;

-- Enable RLS on order_items table
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Policy to allow users to view their own order items
CREATE POLICY "Users can view their own order items" ON order_items
    FOR SELECT
    USING (
        auth.uid()::text = user_id::text
    );

-- Policy to allow users to insert order items
CREATE POLICY "Users can insert order items" ON order_items
    FOR INSERT
    WITH CHECK (
        auth.uid()::text = user_id::text
    );

-- Policy to allow admins to have full access to order_items
CREATE POLICY "Admins have full access to order_items" ON order_items
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.email = 'jaimilpatel2005@gmail.com'
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.email = 'jaimilpatel2005@gmail.com'
        )
    );

-- Grant necessary permissions
GRANT ALL ON order_items TO authenticated;
GRANT ALL ON order_items TO service_role;
