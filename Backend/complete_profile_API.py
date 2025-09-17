
@auth_bp.route('/complete-profile', methods=['PATCH'])
@cross_origin(supports_credentials=True)
@jwt_required()
def complete_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({"msg": "User not found"}), 404

    data = request.get_json()
    if not data:
        return jsonify({"msg": "No data provided"}), 400

    # Handle potential typo from frontend
    if 'emil' in data:
        data['email'] = data.pop('emil')

    # Check for username conflict
    if "username" in data:
        existing = User.query.filter_by(username=data["username"]).first()
        if existing and existing.id != user.id:
            return jsonify({"msg": "Username already taken"}), 400

    # Check for email conflict
    if "email" in data:
        existing = User.query.filter_by(email=data["email"]).first()
        if existing and existing.id != user.id:
            return jsonify({"msg": "Email already in use"}), 400

    # Safely update user fields
    set_user_fields(user, data)

    try:
        db.session.commit()
        return jsonify({"msg": "Profile updated successfully"}), 200
    except Exception as e:
        logging.exception("Error updating profile")
        db.session.rollback()
        return jsonify({"msg": "An error occurred", "error": str(e)}), 500


def set_user_fields(user, data):
    """Assigns fields from data to user object if they exist."""
    fields = [
        "full_name", "email", "username", "bio", "profile_picture",
        "country", "gender", "phone_number", "address"
    ]
    for field in fields:
        if field in data:
            setattr(user, field, data[field]),



fetch("http://localhost:8000/auth/complete-profile", {
  method: "PATCH",
  headers: {
    #"Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  },
  body: JSON.stringify(payload)
});

10.255.255.254