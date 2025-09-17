from flask import Blueprint

# Define the blueprint
profile_bp = Blueprint('profile', __name__)

# Example route
@profile_bp.route('/profile')
def profile():
    return "Profile Page"
