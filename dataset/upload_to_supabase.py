import pandas as pd
import urllib.request
import json

# Your Supabase Credentials
URL = "https://jskovztamqwtpbnzrzwb.supabase.co/rest/v1/inventory_data"
KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impza292enRhbXF3dHBibnpyendiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0OTUxMDksImV4cCI6MjA5MjA3MTEwOX0.1Su4xthrXfEW5zlB0emHSfeuO9PmArOTY3vlVb2LVjM"

def upload_data():
    print("Reading CSV dataset...")
    df = pd.read_csv('retail_store_inventory.csv')

    # 1. Rename CSV columns to exactly match your Supabase SQL table columns
    df.rename(columns={
        'Date': 'date',
        'Store ID': 'store_id',
        'Product ID': 'product_id',
        'Category': 'category',
        'Region': 'region',
        'Inventory Level': 'inventory_level',
        'Units Sold': 'units_sold',
        'Units Ordered': 'units_ordered',
        'Demand Forecast': 'demand_forecast',
        'Price': 'price',
        'Discount': 'discount',
        'Weather Condition': 'weather_condition',
        'Holiday/Promotion': 'holiday_promotion', 
        'Competitor Pricing': 'competitor_pricing',
        'Seasonality': 'seasonality'
    }, inplace=True)

    # 2. Data Cleaning: Match exactly what PostgREST wants
    
    # Cast float numbers in columns meant for Integers
    int_columns = ['inventory_level', 'units_sold', 'units_ordered', 'demand_forecast']
    for col in int_columns:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0).astype(int)
            
    # The SQL expects BOOLEAN.
    df['holiday_promotion'] = df['holiday_promotion'].astype(bool)
    
    # Safely convert NaN floats to None so JSON serializer works correctly
    df = df.where(pd.notnull(df), None)

    # Convert the DataFrame to a list of dictionaries 
    records = df.to_dict('records')

    # 3. Upload to Supabase in batches directly via HTTP REST API
    batch_size = 1000
    total_records = len(records)
    print(f"Total rows to upload: {total_records}")
    
    headers = {
        "apikey": KEY,
        "Authorization": f"Bearer {KEY}",
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
    }

    for i in range(0, total_records, batch_size):
        batch = records[i:i+batch_size]
        data = json.dumps(batch).encode('utf-8')
        
        req = urllib.request.Request(URL, data=data, headers=headers, method='POST')
        try:
            with urllib.request.urlopen(req) as response:
                pass # success
            print(f"Successfully inserted rows {i} to {i + len(batch)}")
        except Exception as e:
            print(f"Error on rows {i} to {i + len(batch)}: {e}")

    print("Data upload complete!")

if __name__ == "__main__":
    upload_data()
