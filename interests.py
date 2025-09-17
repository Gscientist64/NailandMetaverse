from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import User, Interest
from database import db
from flask_cors import CORS
from flask_cors import cross_origin
import uuid

interests_bp = Blueprint('interests', __name__)

CORS(interests_bp, supports_credentials=True)

INTERESTS = [
    {
        "name": "Creative Arts/Entertainment",
        "sub_interests": [
            {"id": 1, "name": "Digital Art & Illustration"},
            {"id": 2, "name": "Music Production & Sound Design"},
            {"id": 3, "name": "Film & Animation"},
            {"id": 4, "name": "Graphic Design"},
            {"id": 5, "name": "Creative Writing & Storytelling"},
            {"id": 6, "name": "Photography"}
        ]
    },
    {
        "name": "Tech & Innovation",
        "sub_interests": [
            {"id": 7, "name": "Blockchain & Cryptography"},
            {"id": 8, "name": "Artificial Intelligence & Machine Learning"},
            {"id": 9, "name": "Software Development & Programming"},
            {"id": 10, "name": "Cybersecurity"},
            {"id": 11, "name": "Gaming & VR/AR"},
            {"id": 12, "name": "Emerging Technologies"}
        ]
    },
    {
        "name": "Business & Entrepreneur",
        "sub_interests": [
            {"id": 13, "name": "Startups & Innovation"},
            {"id": 14, "name": "E-commerce & Digital Marketing"},
            {"id": 15, "name": "Finance & Investment"},
            {"id": 16, "name": "Networking & Leadership"},
            {"id": 17, "name": "Social Entrepreneurship"},
            {"id": 18, "name": "Business Strategy"}
        ]
    },
    {
        "name": "Education & Learning",
        "sub_interests": [
            {"id": 19, "name": "Online Courses & E-Learning"},
            {"id": 20, "name": "Coding & Data Science"},
            {"id": 21, "name": "Language Learning"},
            {"id": 22, "name": "Mentorship & Skill Development"},
            {"id": 23, "name": "Research & Academic Innovation"},
            {"id": 24, "name": "Professional Development"}
        ]
    },
    {
        "name": "Wellness & Lifestyle",
        "sub_interests": [
            {"id": 25, "name": "Fitness & Nutrition"},
            {"id": 26, "name": "Mindfulness & Meditation"},
            {"id": 27, "name": "Mental Health & Wellness"},
            {"id": 28, "name": "Holistic Health"},
            {"id": 29, "name": "Travel & Adventure"},
            {"id": 30, "name": "Lifestyle Coaching"}
        ]
    },
    {
        "name": "Marketplace",
        "sub_interests": [
            {"id": 31, "name": "Digital & Physical Goods Trading"},
            {"id": 32, "name": "Crafts & DIY Projects"},
            {"id": 33, "name": "Sustainable & Eco-friendly Products"},
            {"id": 34, "name": "Service Exchange & Freelancing"},
            {"id": 35, "name": "Product Design & Innovation"},
            {"id": 36, "name": "Local Business Promotion"}
        ]
    },
    {
        "name": "Spirituality",
        "sub_interests": [
            {"id": 37, "name": "Meditation & Mindfulness"},
            {"id": 38, "name": "Personal Growth & Self-Discovery"},
            {"id": 39, "name": "Conscious Living"},
            {"id": 40, "name": "Spiritual Guidance"},
            {"id": 41, "name": "Holistic Wellness"}
        ]
    }
]

@interests_bp.route('/api/interests', methods=['GET', 'PATCH'])
@cross_origin(supports_credentials=True)
@jwt_required(optional=True)
def handle_interests():
    if request.method == 'OPTIONS':
        # Preflight response
        response = jsonify({})
        response.headers.add('Access-Control-Allow-Origin', 'http://localhost:5173')
        response.headers.add('Access-Control-Allow-Headers', 'Authorization, Content-Type')
        response.headers.add('Access-Control-Allow-Methods', 'GET, PATCH, OPTIONS')
        response.headers.add('Access-Control-Allow-Credentials', 'true')
        return response, 200

    if request.method == 'GET':
        try:
            user_id = get_jwt_identity()
            interests = Interest.query.all()

            result = []
            for interest in interests:
                interest_data = {
                    "id": interest.id,
                    "name": interest.name,
                    "sub_interests": [
                        {"id": idx + 1, "name": sub_interest}
                        for idx, sub_interest in enumerate(interest.sub_interests or [])
                    ]
                }
                result.append(interest_data)

            return jsonify(result), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    elif request.method == 'PATCH':
        try:
            user_id = get_jwt_identity()
            user = User.query.get(user_id)

            if not user:
                return jsonify({"error": "User not found"}), 404

            data = request.get_json()
            selected_interests = data.get("interests", [])

            if not isinstance(selected_interests, list):
                return jsonify({"error": "Invalid interests format"}), 400

            if len(selected_interests) > 5:
                return jsonify({"error": "You can select up to 5 main interests only."}), 400

            for interest in selected_interests:
                if not isinstance(interest, dict) or 'name' not in interest:
                    return jsonify({"error": "Each interest must have a name"}), 400

                sub_interests = interest.get("sub_interests", [])
                if not isinstance(sub_interests, list):
                    return jsonify({"error": f"Sub-interests for {interest['name']} must be a list"}), 400

                if len(sub_interests) > 3:
                    return jsonify({
                        "error": f"You can select up to 3 sub-interests for {interest['name']}"
                    }), 400

                if not all(isinstance(sub, str) for sub in sub_interests):
                    return jsonify({
                        "error": f"All sub-interests for {interest['name']} must be strings"
                    }), 400

            user.interests = selected_interests
            db.session.commit()

            return jsonify({"message": "User interests updated."}), 200
        except Exception as e:
            db.session.rollback()
            return jsonify({"error": str(e)}), 500