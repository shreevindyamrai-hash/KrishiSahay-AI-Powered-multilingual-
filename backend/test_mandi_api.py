import requests

API_URL = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"

API_KEY = ""

params = {
    "api-key": API_KEY,
    "format": "json",
    "limit": 1
}

print("Testing Government Mandi API...")
print("URL:", API_URL)

try:
    response = requests.get(
        API_URL,
        params=params,
        timeout=60
    )

    print("\nHTTP STATUS:", response.status_code)
    print("FINAL URL:", response.url)

    print("\nRESPONSE:")
    print(response.text[:3000])

except requests.exceptions.Timeout:
    print("\n❌ Government API timed out.")

except requests.exceptions.ConnectionError as e:
    print("\n❌ Connection error:")
    print(e)

except Exception as e:
    print("\n❌ Unexpected error:")
    print(e)