-- ====================================================================
-- AgriMitra AI - Production Seed Dataset
-- ====================================================================

-- 1. Insert Crops
INSERT INTO crops (id, code, name_en, name_kn, name_hi, category) VALUES
('WHEAT', 'WHEAT', 'Wheat (Sharbati / Lokwan)', 'ಗೋಧಿ', 'गेहूं', 'Cereal Grains'),
('PADDY', 'PADDY', 'Paddy (Sona Masoori / Basmati)', 'ಭತ್ತ (ಅಕ್ಕಿ)', 'धान (चावल)', 'Cereal Grains'),
('ONION', 'ONION', 'Nashik Red Onion', 'ಈರುಳ್ಳಿ', 'प्याज', 'Vegetables & Bulbs'),
('TOMATO', 'TOMATO', 'Hybrid Table Tomato', 'ಟೊಮೆಟೊ', 'टमाटर', 'Vegetables'),
('COTTON', 'COTTON', 'Raw Cotton (Shankar-6)', 'ಹತ್ತಿ', 'कपास', 'Cash Crops'),
('SOYBEAN', 'SOYBEAN', 'Yellow Soybean', 'ಸೋಯಾಬೀನ್', 'सोयाबीन', 'Oilseeds'),
('MUSTARD', 'MUSTARD', 'Black Mustard', 'ಸಾಸಿವೆ', 'सरसों', 'Oilseeds'),
('SUGARCANE', 'SUGARCANE', 'Commercial Sugarcane (Co 0238)', 'ಕಬ್ಬು', 'गन्ना', 'Commercial Crops')
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Farmers
INSERT INTO farmers (id, name, phone, location, state, preferred_language, reward_points, rating) VALUES
('FARMER-001', 'Rameshwar Patil', '+91 9876543210', 'Bhopal Rural, MP', 'Madhya Pradesh', 'kn', 450, 4.95),
('FARMER-002', 'Basavaraj Patil', '+91 9845112233', 'Dharwad, Karnataka', 'Karnataka', 'kn', 320, 4.90),
('FARMER-003', 'Hardeep Singh Dhillon', '+91 9815009988', 'Khanna, Ludhiana', 'Punjab', 'pa', 580, 5.00),
('FARMER-004', 'Dnyaneshwar Jadhav', '+91 9422001122', 'Lasalgaon, Nashik', 'Maharashtra', 'mr', 290, 4.85)
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Corporate Institutional Buyers
INSERT INTO buyers (id, name, company_name, phone, gstin, wallet_balance, rating) VALUES
('BUYER-001', 'Suresh Singhania', 'Agri Agro Logistics Ltd', '+91 9822334455', '23AAACI1234F1Z5', 145000.00, 4.85),
('BUYER-ITC', 'Rajiv Tandon', 'ITC Choupal Sagar', '+91 9830012345', '19AAACI0123M1Z2', 850000.00, 4.95),
('BUYER-ADANI', 'Gautam Parikh', 'Adani Agri Logistics Ltd', '+91 9879011223', '24AAACA0456P1Z8', 1200000.00, 4.90),
('BUYER-CARGILL', 'David D''Souza', 'Cargill India Foods Ltd', '+91 9811099887', '06AAACC0789L1Z1', 950000.00, 4.80),
('BUYER-RELIANCE', 'Manish Ambani', 'Reliance Retail Fresh Ltd', '+91 9820055443', '27AAACR1234F1Z9', 1500000.00, 4.90)
ON CONFLICT (id) DO NOTHING;

-- 4. Insert Active Produce Listings
INSERT INTO produce_listings (id, farmer_id, crop_id, crop_name, variety, quantity_quintals, quality_grade, moisture_percentage, harvest_date, location, min_price_per_quintal, expected_price_per_quintal, current_highest_bid, status, listed_at, expires_at) VALUES
('LIST-101', 'FARMER-001', 'WHEAT', 'Sharbati Premium Wheat', 'Sharbati Gold Grade-A', 120.00, 'Grade A', 10.50, '2026-11-20', 'Bhopal, Madhya Pradesh', 2850.00, 3200.00, 3120.00, 'ACTIVE', CURRENT_TIMESTAMP - INTERVAL '1 day', CURRENT_TIMESTAMP + INTERVAL '1 day'),
('LIST-102', 'FARMER-002', 'PADDY', 'Sona Masoori Paddy', 'BPT 5204 (Sona Masoori)', 200.00, 'Grade A', 11.20, '2026-11-22', 'Dharwad, Karnataka', 2400.00, 2750.00, 2680.00, 'ACTIVE', CURRENT_TIMESTAMP - INTERVAL '18 hours', CURRENT_TIMESTAMP + INTERVAL '30 hours'),
('LIST-103', 'FARMER-004', 'ONION', 'Nashik Red Onion', 'Garwa Winter Crop', 150.00, 'Grade A', 12.00, '2026-11-25', 'Lasalgaon, Nashik, MH', 2300.00, 2700.00, 2580.00, 'ACTIVE', CURRENT_TIMESTAMP - INTERVAL '12 hours', CURRENT_TIMESTAMP + INTERVAL '36 hours')
ON CONFLICT (id) DO NOTHING;

-- 5. Insert Live Bids
INSERT INTO bids (id, listing_id, buyer_id, amount_per_quintal, total_amount, status) VALUES
('BID-901', 'LIST-101', 'BUYER-ITC', 3120.00, 374400.00, 'LEADING'),
('BID-902', 'LIST-101', 'BUYER-ADANI', 3080.00, 369600.00, 'OUTBID'),
('BID-903', 'LIST-102', 'BUYER-CARGILL', 2680.00, 536000.00, 'LEADING'),
('BID-904', 'LIST-103', 'BUYER-RELIANCE', 2580.00, 387000.00, 'LEADING')
ON CONFLICT (id) DO NOTHING;

-- 6. Insert Equipment Store Catalog
INSERT INTO equipment_products (id, name, category, brand, mrp, offer_price, max_points_redeemable, point_value_rupees, image_url, stock_quantity, rating) VALUES
('EQ-01', 'Mahindra OJA 3140 4WD Smart Tractor', 'Tractors & Heavy Machinery', 'Mahindra Farm Equipment', 645000.00, 615000.00, 1500, 10.00, 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80', 12, 4.95),
('EQ-02', 'Jain Precision Drip Irrigation Kit (1 Acre)', 'Micro Irrigation Systems', 'Jain Irrigation Systems Ltd', 38000.00, 32500.00, 800, 10.00, 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80', 45, 4.88),
('EQ-03', 'IFFCO Nano Urea Plus & DAP Combo (Pack of 12)', 'Bio-Fertilizers & Nutrients', 'IFFCO Official', 3600.00, 3100.00, 300, 10.00, 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80', 250, 4.92),
('EQ-04', 'Kirloskar 5HP Solar Powered Irrigation Pump', 'Pumps & Green Energy', 'Kirloskar Brothers Ltd', 145000.00, 128000.00, 1200, 10.00, 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80', 18, 4.87),
('EQ-05', 'AgriBot Kisan 10L Fertilizer Spray Drone', 'Smart Agri Tech & Drones', 'AgriBot Robotics Ltd', 320000.00, 289000.00, 1500, 10.00, 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80', 8, 4.98)
ON CONFLICT (id) DO NOTHING;

-- 7. Insert Historical APMC Mandi Benchmark Prices
INSERT INTO mandi_daily_prices (mandi_name, state, crop_code, modal_price, min_price, max_price, arrivals_quintal, price_date) VALUES
('Khanna Mandi', 'Punjab', 'WHEAT', 2420.00, 2350.00, 2480.00, 54000, '2026-11-29'),
('Karnal APMC', 'Haryana', 'PADDY', 4280.00, 4100.00, 4450.00, 9850, '2026-11-29'),
('Lasalgaon Mandi', 'Maharashtra', 'ONION', 2710.00, 2400.00, 2950.00, 32100, '2026-11-29'),
('Rajkot APMC', 'Gujarat', 'COTTON', 7380.00, 7150.00, 7550.00, 6400, '2026-11-29'),
('Indore Mandi', 'Madhya Pradesh', 'SOYBEAN', 4620.00, 4450.00, 4780.00, 14200, '2026-11-29'),
('Yeshwanthpur APMC', 'Karnataka', 'PADDY', 2650.00, 2520.00, 2740.00, 12800, '2026-11-29');
