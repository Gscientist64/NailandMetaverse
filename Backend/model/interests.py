from flask import Blueprint, request, jsonify, render_template
from database import db
from .models import User, Interest
from flask_jwt_extended import jwt_required, get_jwt_identity

interests_bp = Blueprint("interests", __name__)

# Route to display the interests selection page
@interests_bp.route('/interests', methods=['GET'])
def interests_page():
    return render_template('interests.html')

# API to fetch all interests and sub-interests from the database
@interests_bp.route('/api/interests', methods=['GET'])
def get_interests():
    interests = Interest.query.all()
    result = []
    for interest in interests:
        sub_list = interest.sub_interests

        # Convert string list to list of dicts with IDs
        if isinstance(sub_list, list) and isinstance(sub_list[0], str):
            sub_list = [{"id": i + 1, "name": name} for i, name in enumerate(sub_list)]

        result.append({
            'id': interest.id,
            'name': interest.name,
            'sub_interests': sub_list
        })
    return jsonify(result), 200

# API to save selected user interests
@interests_bp.route('/api/interests', methods=['POST'])
@jwt_required()
def save_user_interests():
    user_id = get_jwt_identity()
    data = request.json
    selected_interests = data.get('main_interests', [])

    if len(selected_interests) > 5:
        return jsonify({'error': 'You can select a maximum of 5 main interests.'}), 400

    for item in selected_interests:
        if len(item.get('sub_interests', [])) > 3:
            return jsonify({'error': f'You can select a maximum of 3 sub-interests for {item["name"]}.'}), 400

    # Save in User model's JSONB field
    user = User.query.get(user_id)
    if user is None:
        return jsonify({'error': 'User not found.'}), 404

    user.interests = selected_interests  # This is a list of dicts (JSONB)
    db.session.commit()

    return jsonify({'message': 'Interests saved successfully.'}), 200

# Export blueprint
__all__ = ['interests_bp']
