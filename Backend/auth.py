import os
import logging
import sys
import firebase_admin
from flask import Blueprint, request, jsonify
from firebase_admin import credentials, auth as firebase_auth
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from database import db
from models import User, Interest
from flask_cors import CORS
from flask_cors import cross_origin
from werkzeug.utils import secure_filename
import uuid

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')
interests_bp = Blueprint('interests', __name__, url_prefix='/api')

CORS(auth_bp, supports_credentials=True)

# Configure upload settings
UPLOAD_FOLDER = 'static/profile_pictures'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}



def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def set_user_fields(user, data, is_google=False):
    if is_google:
        user.firebase_uid = data.get("firebase_uid")
        user.email = data.get("email")
        user.is_google_user = True
    else:
        user.email = data.get("email")
        if 'password' in data and data['password']:
            user.password_hash = generate_password_hash(data['password'])

    for field in ("full_name", "username", "bio", "gender", "country", "address", "phone"):
        if field in data:
            setattr(user, field, data[field])

def validate_signup_data(data):
    if not data.get('email') or not data.get('password'):
        return "Email and password are required!"
    return None

@auth_bp.route('/register', methods=['GET', 'POST', 'OPTIONS'])
@cross_origin(supports_credentials=True)
def register():
    try:
        if request.method == 'OPTIONS':
            response = jsonify({})
            response.headers.add("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
            response.headers.add("Access-Control-Allow-Headers", "Content-Type,Authorization")
            response.headers.add("Access-Control-Allow-Credentials", "true")
            return response, 204

        if request.method == 'GET':
            return jsonify({"message": "Register endpoint is working."}), 200

        data = request.get_json()
        if not data:
            return jsonify({"message": "No data provided"}), 400

        validation_error = validate_signup_data(data)
        if validation_error:
            return jsonify({"message": validation_error}), 400

        # Case-insensitive email check
        existing_email = User.query.filter(db.func.lower(User.email) == db.func.lower(data['email'])).first()
        if existing_email:
            return jsonify({"message": "User already exists!"}), 400
        
        if 'username' in data and User.query.filter_by(username=data['username']).first():
            return jsonify({"message": "Username already taken!"}), 400

        max_id = db.session.query(db.func.max(User.id)).scalar() or 0
        new_id = max_id + 1
        new_uuid = uuid.uuid4()

        new_user = User(
            id=new_id,
            uuid=str(new_uuid),
            email=data['email'],
            password_hash=generate_password_hash(data['password']),
            username=data.get('username'),
            signup_method="email"
        )

        db.session.add(new_user)
        db.session.commit()

        access_token = create_access_token(identity=str(new_user.uuid))
        return jsonify({
            "message": "User created successfully!",
            "access_token": access_token,
            "user": {
                "id": str(new_user.id),
                "email": new_user.email,
                "username": new_user.username
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        logging.error(f"Registration error: {str(e)}", exc_info=True)
        return jsonify({
            "message": "Internal server error",
            "error": str(e)
        }), 500

@auth_bp.route('/login', methods=['POST'])
@cross_origin(supports_credentials=True)
def login():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"msg": "Missing JSON data in request"}), 400
            
        email = data.get("email")
        password = data.get("password")
        
        if not email or not password:
            return jsonify({"msg": "Email and password are required"}), 400

        # Case-insensitive email search
        user = User.query.filter(User.email.ilike(email)).first()

        if not user:
            return jsonify({"msg": "Email not found"}), 401
            
        if user.is_google_user:
            return jsonify({"msg": "Please use Google login for this account"}), 401
            
        if not user.password_hash:
            return jsonify({"msg": "No password set for this account"}), 401
            
        if not check_password_hash(user.password_hash, password):
            return jsonify({"msg": "Incorrect password"}), 401

        access_token = create_access_token(identity=str(user.id))
        return jsonify({
            "access_token": access_token,
            "user": {
                "id": user.id,
                "email": user.email,
                "username": user.username,
                "full_name": user.full_name,
                "bio": user.bio,
                "gender": user.gender,
                "country": user.country,
                "address": user.address,
            #    "phone_number": user.phone,
                "profile_picture": user.profile_picture,
            }
        }), 200
        
    except Exception as e:
        logging.error(f"Login error: {str(e)}")
        return jsonify({"msg": "Internal server error"}), 500

@auth_bp.route('/google-login', methods=['POST'])
@cross_origin(supports_credentials=True)
@jwt_required(optional=True)
def google_login():
    print("/google-login endpoint hit")
    ensure_firebase_initialized()
    data = request.get_json()
    print(f"Received data: {data}")
    id_token = data.get("id_token")
    if not id_token:
        print("No ID token received")
        return jsonify({"msg": "Missing id_token"}), 400

    try:
        decoded = firebase_auth.verify_id_token(id_token)
        print(f"Firebase token decoded: {decoded}")
        firebase_uid = decoded["uid"]
        email = decoded.get("email")
        username = decoded.get("name")  # fallback from Google profile
        picture = decoded.get("picture")  
    except Exception as e:
        print(f"Firebase token verification failed: {str(e)}")
        return jsonify({"msg": "Invalid Firebase token"}), 401

    try:
        user = User.query.filter_by(firebase_uid=firebase_uid).first()
        if user:
            print(f"Existing user found: {user.email} (ID: {user.id})")
        else:
            print("New Google user. Creating account...")
            user = User(
                firebase_uid=firebase_uid,
                email=email,
                username=username,
                profile_picture=picture
            )
            db.session.add(user)
            db.session.commit()
            print(f"New user created: {user.email} (ID: {user.id})")

        access_token = create_access_token(identity=str(user.id))
        print(f"🛡️ JWT token created for user ID: {user.id}")

        return jsonify({
            "access_token": access_token,
            "user": {
                "id": user.id,
                "email": user.email,
                "username": user.username
            },
            "new_user": user.username is None or user.profile_picture is None
        }), 200

    except Exception as e:
        print(f"🔥 Error during user creation/login: {str(e)}")
        db.session.rollback()
        return jsonify({"msg": "Server error", "error": str(e)}), 500

@auth_bp.route('/complete-profile', methods=['GET', 'PATCH'])
@cross_origin(supports_credentials=True)
@jwt_required()
def complete_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if request.method == 'GET':
        if not user:
            return jsonify({"msg": "User not found"}), 404
        return jsonify({
            "email": user.email,
            "id": user.id
        }), 200
    
    if request.method == 'PATCH':
        try:
            data = request.form.to_dict() if request.files else request.get_json()
            
            if "username" in data:
                existing = User.query.filter_by(username=data["username"]).first()
                if existing and existing.id != user.id:
                    return jsonify({"msg": "Username already taken"}), 400

            if "email" in data:
                existing = User.query.filter_by(email=data["email"]).first()
                if existing and existing.id != user.id:
                    return jsonify({"msg": "Email already in use"}), 400

            # Handle file upload if present
            if 'profile_picture' in request.files:
                file = request.files['profile_picture']
                if file:
                    filename = secure_filename(file.filename)
                    file.save(os.path.join('path/to/upload/folder', filename))
                    data['profile_picture'] = filename

            set_user_fields(user, data)
            db.session.commit()
            return jsonify({"msg": "Profile updated successfully"}), 200
            
        except Exception as e:
            return jsonify({"msg": str(e)}), 400


@interests_bp.route('/interests', methods=['GET', 'PATCH', 'OPTIONS'])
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
            if not user_id:
                return jsonify({"error": "Unauthorized"}), 401

            user = User.query.get(user_id)
            if not user:
                return jsonify({"error": "User not found"}), 404

            data = request.get_json()
            if not data:
                return jsonify({"error": "No data provided"}), 400

            selected_interests = data.get("interests", [])
            if not isinstance(selected_interests, list):
                return jsonify({"error": "Invalid interests format"}), 400

            if len(selected_interests) > 5:
                return jsonify({"error": "Maximum 5 main interests allowed"}), 400

            for interest in selected_interests:
                if not isinstance(interest, dict) or 'name' not in interest:
                    return jsonify({"error": "Each interest must have a name"}), 400

                sub_interests = interest.get("sub_interests", [])
                if not isinstance(sub_interests, list):
                    return jsonify({"error": f"sub_interests for {interest['name']} must be a list"}), 400

                if len(sub_interests) > 3:
                    return jsonify({
                        "error": f"Maximum 3 sub-interests allowed for {interest['name']}"
                    }), 400

                if not all(isinstance(sub, str) for sub in sub_interests):
                    return jsonify({
                        "error": f"All sub-interests for {interest['name']} must be strings"
                    }), 400

            user.interests = selected_interests
            db.session.commit()

            return jsonify({
                "message": "Interests updated successfully",
                "interests": selected_interests
            }), 200

        except Exception as e:
            db.session.rollback()
            return jsonify({"error": str(e)}), 500

@auth_bp.route('/me', methods=['GET'])
@cross_origin(supports_credentials=True)
@jwt_required()
def get_profile():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({"msg": "User not found"}), 404

        # Structure the response with all relevant user information
        user_data = {
            "id": user.id,
            "email": user.email,
            "username": user.username,
            "full_name": user.full_name,
            "bio": user.bio,
            "gender": user.gender,
            "country": user.country,
            "address": user.address,
            "phone": user.phone,
            "profile_picture": user.profile_picture,
            "interests": user.interests if user.interests else [],
            "is_google_user": user.is_google_user
        }

        return jsonify(user_data), 200

    except Exception as e:
        logging.error(f"Error fetching user profile: {str(e)}")
        return jsonify({"msg": "Error fetching profile", "error": str(e)}), 500

@auth_bp.route('/upload-profile-pic', methods=['POST'])
@cross_origin(supports_credentials=True)
@jwt_required()
def upload_profile_pic():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404

    if 'profile_picture' not in request.files:
        return jsonify({"msg": "No file uploaded"}), 400

    file = request.files['profile_picture']
    if file.filename == '':
        return jsonify({"msg": "No selected file"}), 400

    if file and allowed_file(file.filename):
        filename = secure_filename(f"{uuid.uuid4()}.{file.filename.rsplit('.', 1)[1].lower()}")
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        
        # Create directory if it doesn't exist
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)
        
        file.save(filepath)
        user.profile_picture = f"/{filepath}"
        db.session.commit()
        
        return jsonify({"msg": "Profile picture uploaded successfully", "path": user.profile_picture}), 200
    else:
        return jsonify({"msg": "Invalid file type"}), 400


@auth_bp.route('/edit-profile', methods=['PATCH'])
@cross_origin(supports_credentials=True)
@jwt_required()
def edit_profile():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({"success": False, "msg": "User not found"}), 404

        # Initialize update data
        update_data = {}
        
        # Handle JSON data (non-file fields)
        if request.form:
            update_data = request.form.to_dict()
        
        # Handle raw JSON if no form data
        if not update_data and request.is_json:
            update_data = request.get_json()
        
        # Check if user is trying to edit restricted fields
        restricted_fields = ['email', 'username']
        for field in restricted_fields:
            if field in update_data:
                return jsonify({
                    "success": False,
                    "msg": f"Cannot update {field} through this endpoint"
                }), 400

        # Handle file upload (profile picture)
        if 'profile_picture' in request.files:
            file = request.files['profile_picture']
            if file and allowed_file(file.filename):
                # Delete old profile picture if exists
                if user.profile_picture:
                    try:
                        old_file_path = os.path.join(UPLOAD_FOLDER, os.path.basename(user.profile_picture))
                        if os.path.exists(old_file_path):
                            os.remove(old_file_path)
                    except Exception as e:
                        logging.error(f"Error deleting old profile picture: {e}")

                # Save new profile picture
                filename = secure_filename(f"{uuid.uuid4()}.{file.filename.rsplit('.', 1)[1].lower()}")
                filepath = os.path.join(UPLOAD_FOLDER, filename)
                os.makedirs(UPLOAD_FOLDER, exist_ok=True)
                file.save(filepath)
                update_data['profile_picture'] = f"/{filepath}"

        # Update allowed user fields
        allowed_fields = ['full_name', 'bio', 'gender', 'country', 'address', 'phone', 'profile_picture']
        for field in allowed_fields:
            if field in update_data:
                setattr(user, field, update_data[field])

        # Handle password change separately
        if 'password' in update_data and update_data['password']:
            if user.is_google_user:
                return jsonify({
                    "success": False,
                    "msg": "Google-authenticated users must change password via Google"
                }), 400
            user.password_hash = generate_password_hash(update_data['password'])

        db.session.commit()

        # Return updated user data (without sensitive fields)
        updated_user = {
            "id": user.id,
            "username": user.username,  # Return but don't allow editing
            "email": user.email,      # Return but don't allow editing
            "full_name": user.full_name,
            "bio": user.bio,
            "gender": user.gender,
            "country": user.country,
            "address": user.address,
            "phone": user.phone,
            "profile_picture": user.profile_picture,
            "is_google_user": user.is_google_user
        }

        return jsonify({
            "success": True,
            "msg": "Profile updated successfully",
            "user": updated_user
        }), 200

    except Exception as e:
        db.session.rollback()
        logging.error(f"Error updating profile: {str(e)}")
        return jsonify({
            "success": False,
            "msg": "Error updating profile",
            "error": str(e)
        }), 500