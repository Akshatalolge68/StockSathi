import requests

url = "http://127.0.0.1:8000/api/chat"
payload = {"message": "Which products are low on stock?"}

try:
    print(f"Sending request to {url}...")
    response = requests.post(url, json=payload, timeout=30)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Failed to connect: {e}")
