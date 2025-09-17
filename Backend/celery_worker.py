from celery import Celery
from celery.schedules import crontab
from sync.sync_all import run_all_syncs
import os
from dotenv import load_dotenv

# ✅ Load .env so Celery sees your environment variables
load_dotenv()

# ✅ Create Celery app with broker and backend from .env
celery_app = Celery(
    "tasks",
    broker=os.getenv("CELERY_BROKER_URL"),
    backend=os.getenv("CELERY_RESULT_BACKEND")
)

# ✅ Register the sync task
@celery_app.task(name="sync_comments_likes_task")
def sync_comments_likes_task():
    run_all_syncs()

# ✅ Configure Celery Beat schedule
celery_app.conf.beat_schedule = {
    'sync-every-5-minutes': {
        'task': 'sync_comments_likes_task',
        'schedule': crontab(minute='*/5'),
    },
}
celery_app.conf.timezone = 'UTC'
