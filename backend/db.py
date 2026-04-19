import urllib.request
import json

SUPABASE_URL = "https://jskovztamqwtpbnzrzwb.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impza292enRhbXF3dHBibnpyendiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0OTUxMDksImV4cCI6MjA5MjA3MTEwOX0.1Su4xthrXfEW5zlB0emHSfeuO9PmArOTY3vlVb2LVjM"

def fetch_from_supabase(endpoint: str, limit: int = 100):
    url = f"{SUPABASE_URL}/rest/v1/{endpoint}?select=*&limit={limit}"
    req = urllib.request.Request(url, headers={
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}"
    })
    try:
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read().decode())
    except Exception as e:
        print(f"Error fetching from Supabase: {e}")
        return []
