import os
from flask import Flask, jsonify
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_socketio import SocketIO
from flask_migrate import Migrate
from dotenv import load_dotenv
from database import db
from instance.database import mongo  
from auth import auth_bp
from routes.commentRoutes import comment_bp  
from routes.likes import likes_bp
from interests import interests_bp
from routes.postRoutes import post_bp

load_dotenv()

# Initialize extensions
jwt = JWTManager()
migrate = Migrate()


# ✅ Firebase Initialization (uncomment if using Firebase)
# FIREBASE_CRED_PATH = os.getenv("FIREBASE_CREDENTIALS")
# if not firebase_admin._apps:
#     if not FIREBASE_CRED_PATH or not os.path.exists(FIREBASE_CRED_PATH):
#         raise FileNotFoundError(f"Firebase credentials not found at: {FIREBASE_CRED_PATH}")
#     initialize_app(credentials.Certificate(FIREBASE_CRED_PATH))

def create_app():
    app = Flask(__name__)

    # ✅ Correct CORS
    CORS(
        app,
        supports_credentials=True,
        origins=os.getenv("CORS_ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    )

    socketio = SocketIO(
        app,
        cors_allowed_origins=os.getenv("SOCKET_ALLOWED_ORIGINS", "http://localhost:3000, http://localhost:5173, https://nailand.com").split(","),
        path='/socket.io',  # Ensure the correct path is set
        async_mode='eventlet'
    )

    # ✅ Configurations
    # Use the appropriate database URI depending on the environment (local or production)
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL') if os.getenv('FLASK_ENV') == 'development' else os.getenv('SQLALCHEMY_DATABASE_URI')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'JWT_SECRET_KEY')

    # ✅ Mongo configuration
    app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/nailand')

    # ✅ Init extensions
    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    socketio.init_app(app)
    mongo.init_app(app)  # ✅ INIT MONGO!

    # ✅ Import models to register them
    with app.app_context():
        import models  

    # ✅ Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(comment_bp, url_prefix='/api')   # ✅ Use correct variable
    app.register_blueprint(likes_bp, url_prefix='/api')
    app.register_blueprint(interests_bp)
    app.register_blueprint(post_bp, url_prefix='/api/posts')

    # ✅ Test route
    @app.route("/api/test", methods=["GET"])
    def test():
        return jsonify({"message": "Backend is working!"}), 200

    # Start the socketio server here
    port = int(os.environ.get("PORT", 8000))  # Get port from environment variable (default to 8000)
    socketio.run(app, debug=True if os.getenv('FLASK_ENV') == 'development' else False, host="0.0.0.0", port=port)

    return app


if __name__ == '__main__':
    create_app()  # Now this just calls create_app() without trying to run socketio here.
