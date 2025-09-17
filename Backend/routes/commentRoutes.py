from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from flask_cors import cross_origin
from datetime import datetime
from bson import ObjectId

# ✅ USE the getter function instead of direct `mongo.db`
from model.mongo_models import get_comments_collection, get_posts_collection

comment_bp = Blueprint("comments", __name__)

@comment_bp.route("/comments", methods=["POST"])
@cross_origin(supports_credentials=True)
@jwt_required()
def create_comment():
    """API to create a comment on a post"""
    try:
        commenter_id = get_jwt_identity()
        if not commenter_id:
            return jsonify({"error": "Unauthorized access! You must log in to comment."}), 401

        data = request.get_json()
        post_id = data.get("post_id")
        comment_text = data.get("comment")

        if not post_id or not comment_text:
            return jsonify({"error": "Post ID and comment content are required!"}), 400

        # Convert post_id to ObjectId
        try:
            post_obj_id = ObjectId(post_id)
        except Exception:
            return jsonify({"error": "Invalid post ID format!"}), 400

        # ✅ Get collections safely
        posts_collection = get_posts_collection()
        comments_collection = get_comments_collection()

        # Find the post and its poster_id
        post = posts_collection.find_one({"_id": post_obj_id})
        if not post:
            return jsonify({"error": "Post not found!"}), 404

        poster_id = post.get("user_id")
        if not poster_id:
            return jsonify({"error": "Post has no associated user_id!"}), 500

        # Construct comment document
        comment_data = {
            "post_id": str(post_obj_id),
            "poster_id": poster_id,
            "commented_by": commenter_id,
            "comment": comment_text,
            "date_commented": datetime.utcnow(),
            "synch_status": False,
            "synced_at": datetime.utcnow()  # ✅ New column
        }   

        insert_result = comments_collection.insert_one(comment_data)
        comment_data["_id"] = str(insert_result.inserted_id)

        return jsonify({"message": "Comment added successfully!", "comment": comment_data}), 201

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": "Internal Server Error"}), 500


@comment_bp.route("/delete/<comment_id>", methods=["DELETE"])
@cross_origin(supports_credentials=True)
@jwt_required()
def delete_comment(comment_id):
    """API to delete a comment (Only the user who commented can delete)"""
    try:
        user_id = get_jwt_identity()
        comments_collection = get_comments_collection()

        comment = comments_collection.find_one({"_id": ObjectId(comment_id)})
        if not comment:
            return jsonify({"error": "Comment not found!"}), 404

        if comment["commented_by"] != user_id:
            return jsonify({"error": "Unauthorized! You can only delete your own comment."}), 403

        comments_collection.delete_one({"_id": ObjectId(comment_id)})

        return jsonify({"message": "Comment deleted successfully!"}), 200

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": "Internal Server Error"}), 500


@comment_bp.route("/edit/<comment_id>", methods=["PUT"])
@cross_origin(supports_credentials=True)
@jwt_required()
def edit_comment(comment_id):
    """API to edit a comment (Only the user who commented can edit)"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        new_comment_text = data.get("comment")

        if not new_comment_text:
            return jsonify({"error": "New comment content is required!"}), 400

        comments_collection = get_comments_collection()

        comment = comments_collection.find_one({"_id": ObjectId(comment_id)})
        if not comment:
            return jsonify({"error": "Comment not found!"}), 404

        if comment["commented_by"] != user_id:
            return jsonify({"error": "Unauthorized! You can only edit your own comment."}), 403

        comments_collection.update_one(
            {"_id": ObjectId(comment_id)},
            {"$set": {
                "comment": new_comment_text,
                "date_commented": datetime.utcnow(),
                "synced_at": datetime.utcnow()  # ✅ Update sync time too
            }}
        )

        return jsonify({"message": "Comment updated successfully!"}), 200

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": "Internal Server Error"}), 500
