import os
import json
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.conf import settings
from .utils import get_twitch_access_token
import requests

GAMES_CACHE_FILE_PATH = os.path.join(settings.BASE_DIR, 'game_cache.json')  # or wherever you want to store it


@api_view(['GET'])
def fetch_games_cache(request):
    genre_id = request.GET.get('genre', None)  # <-- read genre query param
    platform_id = request.GET.get('platform', None) 
    sort_by = request.GET.get('sort_by' , None)
    use_cache = request.GET.get('cache', 'true').lower() == 'true'  # default: use cache
    use_cache = False
    search_by = request.GET.get('search_by' , None)
    # # If cache exists and we're using it
    # if use_cache and os.path.exists(GAMES_CACHE_FILE_PATH):
    #     with open(GAMES_CACHE_FILE_PATH, 'r') as f:
    #         data = json.load(f)
    #         try:
    #             if genre_id:
    #                 genre_id = int(genre_id)
    #                 data = [game for game in data if genre_id in game.get('genres', [])]
    #             if platform_id:
    #                 platform_id = int(platform_id)   
    #                 data = [
    #                     game for game in data
    #                     if any(p.get('id') == platform_id for p in game.get('platforms', []))
    #                 ]
    #             # if sort_by:
    #             #     data.sort(key=lambda game: game.get(sort_by))
    #             # print("x")    
    #         except ValueError:
    #             pass  # ignore invalid genre IDs
    #     return Response(data)

    # Otherwise, fetch from API
    access_token = get_twitch_access_token()
    if not access_token:
        return Response({'error': 'Failed to retrieve access token'}, status=500)

    url = "https://api.igdb.com/v4/games"
    headers = {
        "Client-ID": settings.TWITCH_CLIENT_ID,
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "text/plain"
    }

    
    where_clauses = []
    if genre_id:
        where_clauses.append(f"genres = ({genre_id})")
    if platform_id and platform_id != 1:
        where_clauses.append(f"platforms = ({platform_id})")
    where_str = ""
    if where_clauses:
        where_str = "where " + " & ".join(where_clauses) + ";"
    sort_by_str = ""
    if sort_by:
        sort_by_str = f"sort {sort_by} desc;"
    search_by_str = ""
    if search_by:
        search_by_str = f'search "{search_by}";'

    # print(url)

    # fields * ;
    # sort popularity desc;
    body = f"""
    {search_by_str}
    fields name, cover.url ,genres,platforms.alternative_name , rating , *;
    {where_str}
    {sort_by_str}
    limit 150;
    """
    # print(body)
    try:
        response = requests.post(url, headers=headers, data=body)
        response.raise_for_status()
        data = response.json()

        # # Save to cache
        # with open(GAMES_CACHE_FILE_PATH, 'w') as f:
        #     json.dump(data, f, indent=2)

        return Response(data)
    except requests.exceptions.RequestException as e:
        return Response({'error': str(e)}, status=500)

GENRES_CACHE_FILE_PATH = os.path.join(settings.BASE_DIR, 'genres_cache.json')




@api_view(['GET'])
def fetch_game(request , slug):
    # slug = request.GET.get('slug', None)  
    access_token = get_twitch_access_token()
    if not access_token:
        return Response({'error': 'Failed to retrieve access token'}, status=500)

    url = "https://api.igdb.com/v4/games"
    headers = {
        "Client-ID": settings.TWITCH_CLIENT_ID,
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "text/plain"
    }

    # fields * ;
    # sort popularity desc;
    body = f"""
    fields name, cover.url ,genres,platforms.alternative_name , rating , *;
    where slug = "{slug}";
    """
    # print(body)
    try:
        response = requests.post(url, headers=headers, data=body)
        response.raise_for_status()
        data = response.json()
        return Response(data[0] if data else [])
    
    except requests.exceptions.RequestException as e:
        return Response({'error': str(e)}, status=500)

GENRES_CACHE_FILE_PATH = os.path.join(settings.BASE_DIR, 'genres_cache.json')


@api_view(['GET'])
def fetch_genres_cache(request):
    use_cache = request.GET.get('cache', 'true').lower() == 'true'  # default: use cache

    # If cache exists and we're using it
    if use_cache and os.path.exists(GENRES_CACHE_FILE_PATH):
        with open(GENRES_CACHE_FILE_PATH, 'r') as f:
            data = json.load(f)
        return Response(data)

    # Otherwise, fetch from API
    access_token = get_twitch_access_token()
    if not access_token:
        # Fall back to cache if available
        if os.path.exists(GENRES_CACHE_FILE_PATH):
            with open(GENRES_CACHE_FILE_PATH, 'r') as f:
                data = json.load(f)
            return Response(data)
        return Response({'error': 'Failed to retrieve access token'}, status=500)

    url = "https://api.igdb.com/v4/genres"
    headers = {
        "Client-ID": settings.TWITCH_CLIENT_ID,
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "text/plain"
    }

    body = """
    fields * ;
    sort popularity desc;
    limit 100;
    """

    try:
        response = requests.post(url, headers=headers, data=body)
        response.raise_for_status()
        data = response.json()

        # Save to cache
        with open(GENRES_CACHE_FILE_PATH, 'w') as f:
            json.dump(data, f, indent=2)

        return Response(data)
    except requests.exceptions.RequestException as e:
        # Fall back to cache if available
        if os.path.exists(GENRES_CACHE_FILE_PATH):
            with open(GENRES_CACHE_FILE_PATH, 'r') as f:
                data = json.load(f)
            return Response(data)
        return Response({'error': str(e)}, status=500)






@api_view(['GET'])
def fetch_platforms_cache(request):
    # use_cache = request.GET.get('cache', 'true').lower() == 'true'  # default: use cache
    # use_cache = False
    # search_by = request.GET.get('search_by' , None)
    # If cache exists and we're using it
    # if use_cache and os.path.exists(GAMES_CACHE_FILE_PATH):
    #     with open(GAMES_CACHE_FILE_PATH, 'r') as f:
    #         data = json.load(f)
    #         try:
    #             if genre_id:
    #                 genre_id = int(genre_id)
    #                 data = [game for game in data if genre_id in game.get('genres', [])]
    #             if platform_id:
    #                 platform_id = int(platform_id)   
    #                 data = [
    #                     game for game in data
    #                     if any(p.get('id') == platform_id for p in game.get('platforms', []))
    #                 ]
    #             # if sort_by:
    #             #     data.sort(key=lambda game: game.get(sort_by))
    #             # print("x")    
    #         except ValueError:
    #             pass  # ignore invalid genre IDs
    #     return Response(data)

    # Otherwise, fetch from API
    access_token = get_twitch_access_token()
    if not access_token:
        return Response({'error': 'Failed to retrieve access token'}, status=500)

    url = "https://api.igdb.com/v4/platforms"
    headers = {
        "Client-ID": settings.TWITCH_CLIENT_ID,
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "text/plain"
    }

    
    # print(url)

    # fields * ;
    # sort popularity desc;
    body = f"""
    fields id , name;
    limit 150;
    """
    # print(body)
    try:
        response = requests.post(url, headers=headers, data=body)
        response.raise_for_status()
        data = response.json()
        # # Save to cache
        # with open(GAMES_CACHE_FILE_PATH, 'w') as f:
        #     json.dump(data, f, indent=2)
        # print(data)
        return Response(data)
    except requests.exceptions.RequestException as e:
        return Response({'error': str(e)}, status=500)


@api_view(['GET'])
def fetch_video(request , game_id):
    # slug = request.GET.get('slug', None)  
    access_token = get_twitch_access_token()
    if not access_token:
        return Response({'error': 'Failed to retrieve access token'}, status=500)

    url = "https://api.igdb.com/v4/game_videos"
    headers = {
        "Client-ID": settings.TWITCH_CLIENT_ID,
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "text/plain"
    }

    # fields * ;
    # sort popularity desc;
    body = f"""
    fields *;
    where game = {game_id};
    """
    # print(body)
    try:
        response = requests.post(url, headers=headers, data=body)
        response.raise_for_status()
        data = response.json()
        # print(data)
        return Response(data if data else [])
    
    except requests.exceptions.RequestException as e:
        # print("x")
        return Response({'error': str(e)}, status=500)
