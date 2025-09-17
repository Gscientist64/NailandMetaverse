# backend/wsgi.py
from app import create_app
from flask_socketio import SocketIO

# Create the Flask application
app = create_app()
socketio = SocketIO(app, cors_allowed_origins="*")

if __name__ == '__main__':
    socketio.run(app, debug=True, host="127.0.0.1", port=8000)
