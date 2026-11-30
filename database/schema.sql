-- ====================================================================
-- AgriMitra AI - Enterprise Relational Database Schema (PostgreSQL)
-- Regulated Farmer-to-Market Direct Trading, Stock Bidding & Wallets
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ENUMS
CREATE TYPE user_role_type AS ENUM ('FARMER', 'BUYER', 'ADMIN');
CREATE TYPE quality_grade_type AS ENUM ('Grade A', 'Grade B', 'Grade C');
CREATE TYPE listing_status_type AS ENUM ('ACTIVE', 'CLOSED', 'SOLD', 'EXPIRED');
CREATE TYPE bid_status_type AS ENUM ('LEADING', 'OUTBID', 'ACCEPTED', 'REJECTED');
CREATE TYPE wallet_txn_type AS ENUM ('CREDIT', 'DEBIT');
CREATE TYPE order_status_type AS ENUM ('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED');

-- 3. FARMERS TABLE
CREATE TABLE farmers (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    location VARCHAR(200) NOT NULL,
    state VARCHAR(100) NOT NULL,
    preferred_language VARCHAR(10) DEFAULT 'en', -- en, kn, hi, te, ta, etc.
    reward_points INTEGER DEFAULT 0 CHECK (reward_points >= 0),
    is_verified BOOLEAN DEFAULT TRUE,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. BUYERS TABLE
CREATE TABLE buyers (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    company_name VARCHAR(200) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    gstin VARCHAR(30) UNIQUE,
    wallet_balance NUMERIC(12, 2) DEFAULT 0.00 CHECK (wallet_balance >= 0.00),
    is_verified BOOLEAN DEFAULT TRUE,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. AGRICULTURAL CROPS CATALOG
CREATE TABLE crops (
    id VARCHAR(32) PRIMARY KEY, -- e.g., 'WHEAT', 'PADDY', 'ONION'
    code VARCHAR(32) UNIQUE NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    name_kn VARCHAR(100) NOT NULL,
    name_hi VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    standard_unit VARCHAR(20) DEFAULT 'Quintal'
);

-- 6. PRODUCE LISTINGS (Order Book Listings)
CREATE TABLE produce_listings (
    id VARCHAR(64) PRIMARY KEY,
    farmer_id VARCHAR(64) NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
    crop_id VARCHAR(32) NOT NULL REFERENCES crops(id),
    crop_name VARCHAR(150) NOT NULL,
    variety VARCHAR(100) NOT NULL,
    quantity_quintals NUMERIC(10, 2) NOT NULL CHECK (quantity_quintals > 0),
    quality_grade quality_grade_type DEFAULT 'Grade A',
    moisture_percentage NUMERIC(4, 2),
    harvest_date DATE NOT NULL,
    location VARCHAR(200) NOT NULL,
    min_price_per_quintal NUMERIC(10, 2) NOT NULL CHECK (min_price_per_quintal > 0),
    expected_price_per_quintal NUMERIC(10, 2) NOT NULL,
    current_highest_bid NUMERIC(10, 2) NOT NULL,
    status listing_status_type DEFAULT 'ACTIVE',
    listed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- 7. LISTING IMAGES
CREATE TABLE listing_images (
    id SERIAL PRIMARY KEY,
    listing_id VARCHAR(64) NOT NULL REFERENCES produce_listings(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE
);

-- 8. LIVE BIDS (Order Book Depth)
CREATE TABLE bids (
    id VARCHAR(64) PRIMARY KEY,
    listing_id VARCHAR(64) NOT NULL REFERENCES produce_listings(id) ON DELETE CASCADE,
    buyer_id VARCHAR(64) NOT NULL REFERENCES buyers(id) ON DELETE CASCADE,
    amount_per_quintal NUMERIC(10, 2) NOT NULL CHECK (amount_per_quintal > 0),
    total_amount NUMERIC(12, 2) NOT NULL,
    status bid_status_type DEFAULT 'LEADING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. SETTLED TRANSACTIONS (Zero Commission Floor)
CREATE TABLE transactions (
    id VARCHAR(64) PRIMARY KEY,
    listing_id VARCHAR(64) REFERENCES produce_listings(id),
    farmer_id VARCHAR(64) NOT NULL REFERENCES farmers(id),
    buyer_id VARCHAR(64) NOT NULL REFERENCES buyers(id),
    crop_name VARCHAR(150) NOT NULL,
    quantity_quintals NUMERIC(10, 2) NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    platform_commission NUMERIC(10, 2) DEFAULT 0.00, -- Guaranteed 0%
    farmer_reward_points_awarded INTEGER DEFAULT 0,
    invoice_number VARCHAR(64) UNIQUE NOT NULL,
    settled_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) DEFAULT 'SETTLED'
);

-- 10. BUYER PREPAID WALLET LEDGER
CREATE TABLE buyer_wallet_ledger (
    id VARCHAR(64) PRIMARY KEY,
    buyer_id VARCHAR(64) NOT NULL REFERENCES buyers(id) ON DELETE CASCADE,
    type wallet_txn_type NOT NULL,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    description TEXT NOT NULL,
    balance_after NUMERIC(12, 2) NOT NULL,
    reference_transaction_id VARCHAR(64),
    status VARCHAR(30) DEFAULT 'SUCCESS',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. AGRICULTURAL EQUIPMENT & REWARDS STORE
CREATE TABLE equipment_products (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    brand VARCHAR(150) NOT NULL,
    mrp NUMERIC(12, 2) NOT NULL,
    offer_price NUMERIC(12, 2) NOT NULL,
    max_points_redeemable INTEGER NOT NULL CHECK (max_points_redeemable >= 0),
    point_value_rupees NUMERIC(6, 2) DEFAULT 10.00,
    image_url TEXT NOT NULL,
    stock_quantity INTEGER DEFAULT 50,
    rating NUMERIC(3, 2) DEFAULT 4.90
);

-- 12. STORE REDEMPTION ORDERS
CREATE TABLE store_orders (
    id VARCHAR(64) PRIMARY KEY,
    farmer_id VARCHAR(64) NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
    product_id VARCHAR(64) NOT NULL REFERENCES equipment_products(id),
    points_redeemed INTEGER NOT NULL,
    discount_amount NUMERIC(12, 2) NOT NULL,
    final_price_paid NUMERIC(12, 2) NOT NULL,
    status order_status_type DEFAULT 'CONFIRMED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 13. MANDI APMC HISTORICAL & FORECAST DATA
CREATE TABLE mandi_daily_prices (
    id SERIAL PRIMARY KEY,
    mandi_name VARCHAR(150) NOT NULL,
    state VARCHAR(100) NOT NULL,
    crop_code VARCHAR(32) NOT NULL REFERENCES crops(id),
    modal_price NUMERIC(10, 2) NOT NULL,
    min_price NUMERIC(10, 2) NOT NULL,
    max_price NUMERIC(10, 2) NOT NULL,
    arrivals_quintal INTEGER NOT NULL,
    price_date DATE NOT NULL,
    source VARCHAR(50) DEFAULT 'Agmarknet GoI'
);

-- 14. INDEXES FOR HIGH-THROUGHPUT TRADING
CREATE INDEX idx_listings_crop_status ON produce_listings(crop_id, status);
CREATE INDEX idx_listings_farmer ON produce_listings(farmer_id);
CREATE INDEX idx_bids_listing ON bids(listing_id, amount_per_quintal DESC);
CREATE INDEX idx_wallet_buyer ON buyer_wallet_ledger(buyer_id, created_at DESC);
CREATE INDEX idx_mandi_prices_crop_date ON mandi_daily_prices(crop_code, price_date DESC);

-- 15. SMART LOGISTICS & TRANSPORT BOOKINGS
CREATE TABLE transport_providers (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    hub_city VARCHAR(150) NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 4.90,
    trips_completed INTEGER DEFAULT 0,
    fleet_count INTEGER DEFAULT 10,
    has_gps BOOLEAN DEFAULT TRUE,
    transit_insurance_included BOOLEAN DEFAULT TRUE,
    contact_phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transport_bookings (
    id VARCHAR(64) PRIMARY KEY,
    provider_id VARCHAR(64) REFERENCES transport_providers(id),
    farmer_id VARCHAR(64) REFERENCES farmers(id),
    buyer_id VARCHAR(64) REFERENCES buyers(id),
    listing_id VARCHAR(64) REFERENCES produce_listings(id),
    vehicle_name VARCHAR(100) NOT NULL,
    vehicle_number VARCHAR(30) NOT NULL,
    driver_name VARCHAR(150) NOT NULL,
    driver_phone VARCHAR(20) NOT NULL,
    pickup_location TEXT NOT NULL,
    destination_mandi TEXT NOT NULL,
    distance_km NUMERIC(8, 2) NOT NULL,
    total_freight_cost NUMERIC(10, 2) NOT NULL,
    current_status VARCHAR(40) DEFAULT 'BOOKED',
    loading_otp VARCHAR(10) NOT NULL,
    booked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transport_farmer ON transport_bookings(farmer_id);
CREATE INDEX idx_transport_status ON transport_bookings(current_status);
