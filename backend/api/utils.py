import requests
from django.conf import settings

def get_twitch_access_token():
    url = "https://id.twitch.tv/oauth2/token"
    payload = {
        "client_id": settings.TWITCH_CLIENT_ID,
        "client_secret": settings.TWITCH_CLIENT_SECRET,
        "grant_type": "client_credentials"
    }
    try:
        response = requests.post(url, data=payload)
        response.raise_for_status()
        return response.json().get("access_token")
    except requests.exceptions.RequestException as e:
        print(f"Error fetching access token: {e}")
        return None
