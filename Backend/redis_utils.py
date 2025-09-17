import redis
import json
import logging
import psycopg2
import os
from dotenv import load_dotenv
from instance.database import postgres_conn

# Load environment variables
load_dotenv()

logging.basicConfig(level=logging.INFO)
log = logging.getLogger(__name__)

# Redis config from .env
REDIS_HOST = os.getenv("REDIS_HOST")
REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))
REDIS_DB = int(os.getenv("REDIS_DB", 0))
REDIS_PASSWORD = os.getenv("REDIS_PASSWORD")  # Optional

# Connect to Redis
redis_client = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    db=REDIS_DB,
    password=REDIS_PASSWORD,
    decode_responses=True
)

USERNAME_CANDIDATES = ["username", "name", "email"]
AVATAR_CANDIDATES   = ["avatar", "profile_picture", "profile_image", "image_url", "photo_url", "picture", "avatar_url", "image", "photo"]

def _get_user_columns():
    with postgres_conn.cursor() as cur:
        cur.execute("""
            SELECT column_name
            FROM information_schema.columns
            WHERE table_name = 'users'
        """)
        cols = {r[0] for r in cur.fetchall()}
    return cols

def _select_fields(cols):
    # pick username field
    uname = next((c for c in USERNAME_CANDIDATES if c in cols), None)
    if not uname:
        uname = "email" if "email" in cols else None
    # pick avatar field (optional)
    avat = next((c for c in AVATAR_CANDIDATES if c in cols), None)
    return uname, avat

def _fetch_user_row_by_id(user_id):
    cols = _get_user_columns()
    uname, avat = _select_fields(cols)
    fields = [uname] if uname else []
    if avat: fields.append(avat)
    if not fields:
        # no suitable columns, return minimal profile
        return {"username": str(user_id), "avatar": None}

    with postgres_conn.cursor() as cur:
        cur.execute(f"SELECT {', '.join(fields)} FROM users WHERE id = %s", (str(user_id),))
        row = cur.fetchone()

    if not row:
        return None

    data = {}
    if uname:
        data["username"] = row[0]
    if avat:
        data["avatar"] = row[1 if uname else 0]
    else:
        data["avatar"] = None
    return data

def get_user_profile(user_id):
    key = f"user:{user_id}"
    try:
        cached = redis_client.get(key)
        if cached:
            return json.loads(cached)
    except Exception as e:
        log.warning("❌ Redis lookup failed: %s", e)

    return cache_user_data(user_id)

def cache_user_data(user_id):
    try:
        data = _fetch_user_row_by_id(user_id)
        if not data:
            return None
        try:
            # cache for 1 hour if Redis is up
            redis_client.setex(f"user:{user_id}", 3600, json.dumps(data))
        except Exception as e:
            log.warning("❌ Redis cache write failed: %s", e)
        return data
    except psycopg2.Error as e:
        log.error("❌ Postgres error fetching user %s: %s", user_id, e)
        return None
