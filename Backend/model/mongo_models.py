# model/mongo_models.py

from instance.database import mongo

def get_comments_collection():
    """
    Always get a fresh comments collection from the current connected mongo instance.
    Avoid caching at import time!
    """
    return mongo.db["comments"]

def get_likes_collection():
    """
    Always get a fresh likes collection.
    """
    return mongo.db["likes"]

def get_posts_collection():
    """
    Example for posts if you have it.
    """
    return mongo.db["user_posts"]
