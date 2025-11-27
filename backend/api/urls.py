from django.urls import path
from .views import fetch_game, fetch_games_cache  , fetch_genres_cache, fetch_platforms_cache, fetch_video

urlpatterns = [
    path('games/', fetch_games_cache, name='fetch_games_cache'),
    path('games/<slug:slug>', fetch_game, name='fetch_game'),
    path('games/<slug:game_id>/video', fetch_video, name='fetch_game'),
    # path('genres/', fetch_genres, name='fetch_genres'),
    path('genres/', fetch_genres_cache , name='fetch_genres_cache'),
    path('platforms/', fetch_platforms_cache , name='fetch_platforms_cache'),
    
]



