import os
import logging
import re
from datetime import datetime
from bson import ObjectId
from flask import Blueprint, request, jsonify, url_for, send_from_directory, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename

from instance.database import mongo, postgres_conn
from redis_utils import get_user_profile, cache_user_data
from flask import current_app

post_bp = Blueprint("posts", __name__)
logging.basicConfig(level=logging.DEBUG)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}

def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

# ### Make an absolute upload dir under the app root
def get_upload_folder() -> str:
    root = current_app.root_path  # absolute to the Flask app
    folder = os.path.join(root, "static", "uploads")
    os.makedirs(folder, exist_ok=True)
    return folder

# ### Optional: serve uploads via the API so Nginx config doesn’t need changes
@post_bp.route("/uploads/<path:filename>", methods=["GET"])
def serve_upload(filename):
    return send_from_directory(get_upload_folder(), filename)

# GET: paginated posts
@post_bp.route("/get-post", methods=["GET"])
def get_all_posts():
    try:
        page = max(int(request.args.get("page", 1)), 1)
        limit = max(int(request.args.get("limit", 10)), 1)

        skip = (page - 1) * limit
        total_count = mongo.db.user_posts.count_documents({})
        posts_cursor = (mongo.db.user_posts.find({})
                        .sort("date_post_created", -1)
                        .skip(skip).limit(limit))
        posts_list = list(posts_cursor)

        for p in posts_list:
            p["_id"] = str(p["_id"])
            # ensure JSON-serializable
            if isinstance(p.get("date_post_created"), datetime):
                p["date_post_created"] = p["date_post_created"].isoformat()
            if isinstance(p.get("date_post_modified"), datetime):
                p["date_post_modified"] = p["date_post_modified"].isoformat()

        total_pages = (total_count // limit) + (1 if total_count % limit else 0)
        return jsonify({
            "success": True,
            "posts": posts_list,
            "total_count": total_count,
            "total_pages": total_pages,
            "current_page": page,
            "limit": limit
        }), 200

    except Exception as e:
        logging.error("❌ Error fetching posts: %s", e, exc_info=True)
        return jsonify({"success": False, "error": "Failed to fetch posts"}), 500

# POST: create post
@post_bp.route("/create", methods=["POST"])
@jwt_required()
def create_post():
    try:
        user_id = str(get_jwt_identity())
        post_text = (request.form.get("post") or request.form.get("message") or "").strip()

        # collect files from both 'image' and 'images'
        files = []
        single = request.files.get("image")
        if single:
            files.append(single)
        files.extend(request.files.getlist("images"))

        if not post_text and not files:
            return jsonify({"error": "Post content or image required!"}), 400

        # try Redis first
        user_profile = get_user_profile(user_id) or cache_user_data(user_id)

        # UUID → id fallback (no selecting missing columns!)
        if not user_profile and re.fullmatch(r"[0-9a-fA-F-]{32,36}", user_id):
            with postgres_conn.cursor() as cur:
                cur.execute("SELECT id FROM users WHERE uuid = %s", (user_id,))
                row = cur.fetchone()
            if row:
                user_id = str(row[0])
                user_profile = get_user_profile(user_id) or cache_user_data(user_id)

        if not user_profile:
            return jsonify({"error": "User not found!"}), 404

        username = user_profile.get("username")
        avatar = user_profile.get("avatar")

        image_urls = []
        upload_dir = get_upload_folder()

        for file in files:
            if not file or not file.filename:
                continue
            if not allowed_file(file.filename):
                logging.warning("⚠️ Skipped invalid file: %s", file.filename)
                continue
            filename = secure_filename(file.filename)
            unique_name = f"{ObjectId()}_{filename}"
            file_path = os.path.join(upload_dir, unique_name)
            file.save(file_path)

            # ### Use the API route to serve the image (works with your /api proxy)
            image_url = url_for("posts.serve_upload", filename=unique_name, _external=True)
            image_urls.append(image_url)

        now = datetime.utcnow()
        post_doc = {
            "user_id": user_id,
            "username": username,
            "avatar": avatar,
            "post": post_text,
            "images": image_urls,
            "post_id": str(ObjectId()),
            "date_post_created": now,
            "date_post_modified": now,
        }

        result = mongo.db.user_posts.insert_one(post_doc)
        if not result.inserted_id:
            return jsonify({"error": "Failed to save post!"}), 500

        # Build JSON-safe payload for response & sockets
        post_out = dict(post_doc)
        post_out["_id"] = str(result.inserted_id)
        post_out["date_post_created"] = now.isoformat()
        post_out["date_post_modified"] = now.isoformat()

        # ### Emit BEFORE returning so clients see it live
        try:
            sio = current_app.extensions.get("socketio")  # Flask-SocketIO registers here
            if sio:
                sio.emit("post:new", post_out, namespace="/ws/chat", broadcast=True)
        except Exception as se:
            logging.warning("⚠️ Socket emit failed: %s", se)

        return jsonify({"message": "Post created successfully!", "post": post_out}), 201

    except Exception as e:
        logging.error("❌ Error creating post: %s", e, exc_info=True)
        return jsonify({"error": "Internal Server Error", "details": str(e)}), 500
