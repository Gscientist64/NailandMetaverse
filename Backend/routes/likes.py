from flask import Blueprint, request, jsonify
from datetime import datetime
from model.mongo_models import get_likes_collection

likes_bp = Blueprint('likes', __name__)


@likes_bp.route('/likes', methods=['POST'])
def like_post():
    data = request.get_json()
    like = {
        "user_id": data["user_id"],
        "post_id": data["post_id"],
        "created_at": datetime.utcnow(),
        "synch_status": False
    }

    result = get_likes_collection.insert_one(like)
    return jsonify({"message": "Like added", "mongo_id": str(result.inserted_id)}), 201
