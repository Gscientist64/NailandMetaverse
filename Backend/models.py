# SQLAlchemy models
from flask_bcrypt import Bcrypt
from flask_jwt_extended import create_access_token
from datetime import datetime
from sqlalchemy.dialects.postgresql import JSONB, UUID
from flask_sqlalchemy import SQLAlchemy
from database import db
import uuid
from sqlalchemy.dialects.postgresql import VARCHAR

bcrypt = Bcrypt()

class User(db.Model):
    __tablename__ = 'users'
    __table_args__ = {'extend_existing': True}

    # Changed id to regular column (not primary key)
    id = db.Column(db.Integer, autoincrement=True, unique=True, nullable=False)
    # Made uuid the primary key
    uuid = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, nullable=False)
    firebase_uid = db.Column(db.String(256), unique=True, nullable=True)
    full_name = db.Column(db.String(100), nullable=True)
    username = db.Column(db.String(50), unique=True, nullable=True)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=True)
    gender = db.Column(db.String(10))
    country = db.Column(db.String(50))
    address = db.Column(db.String(255))
    phone_number = db.Column(db.String(20))
    bio = db.Column(db.Text)
    date_of_birth = db.Column(db.Date)
    education = db.Column(db.String(255))
    workspace = db.Column(db.String(255))
    profile_picture = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    signup_method = db.Column(db.String(10), nullable=False, default="email")
    is_google_user = db.Column(db.Boolean, default=False)  # Changed default to False
    interests = db.Column(JSONB)

    def set_password(self, password):
        if not password or self.signup_method == "google":
            return
        self.password_hash = bcrypt.generate_password_hash(password).decode('utf-8')

    def check_password(self, password):
        if self.signup_method == "google" or not self.password_hash:
            return False
        return bcrypt.check_password_hash(self.password_hash, password)

    def generate_token(self):
        # Changed to use uuid as identity
        return create_access_token(identity=str(self.uuid))

class Interest(db.Model):
    __tablename__ = 'interests'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    sub_interests = db.Column(JSONB, nullable=True)
    created_by = db.Column(db.String(100), nullable=False, default='Isaac & Godwin')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f'<Interest {self.name}>'

class Comment(db.Model):
    __tablename__ = 'comments'

    id = db.Column(db.Integer, autoincrement=True, unique=True, nullable=False)
    mongo_id = db.Column(VARCHAR(255), primary_key=True, unique=True, nullable=False)
    post_id = db.Column(VARCHAR(255), nullable=False)
    # Changed to UUID type for foreign keys
    posted_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid', ondelete="CASCADE"), nullable=False)
    commented_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid', ondelete="CASCADE"), nullable=False)
    modified_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid', ondelete="CASCADE"), nullable=True)
    content = db.Column(db.Text, nullable=False)
    date_commented = db.Column(db.DateTime, default=datetime.utcnow)
    date_modified = db.Column(db.DateTime, default=datetime.utcnow)
    synced_at = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), nullable=False, default="active")

    # Relationships updated for UUID
    poster = db.relationship('User', foreign_keys=[posted_by], backref='posted_comments')
    commenter = db.relationship('User', foreign_keys=[commented_by], backref='comments_made')
    modifier = db.relationship('User', foreign_keys=[modified_by], backref='comments_modified')

    def __repr__(self):
        return f"<Comment {self.id} by User {self.commented_by}>"

class Like(db.Model):
    __tablename__ = "likes"
    __table_args__ = {'extend_existing': True}
    id = db.Column(db.Integer, autoincrement=True, unique=True, nullable=False)
    mongo_id = db.Column(VARCHAR(255), primary_key=True, unique=True, nullable=False)
    post_id = db.Column(VARCHAR(255), nullable=False)
    # Changed to UUID type for foreign keys
    liked_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid'), nullable=False)
    posted_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid'), nullable=False)
    status = db.Column(db.String(20), nullable=False, default="active")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    modified_at = db.Column(db.DateTime, default=datetime.utcnow)
    modified_by = db.Column(UUID(as_uuid=True), db.ForeignKey('users.uuid'), nullable=True)
    # Relationships updated for UUID
    liker = db.relationship('User', foreign_keys=[liked_by], backref='likes_made')
    poster = db.relationship('User', foreign_keys=[posted_by], backref='posts_liked')
    modifier = db.relationship('User', foreign_keys=[modified_by], backref='likes_modified')

    def __repr__(self):
        return f"<Like id={self.id} post_id={self.post_id} liked_by={self.liked_by} status={self.status}>"

class Post(db.Model):
    __tablename__ = "posts"

    id = db.Column(db.Integer, autoincrement=True, unique=True, nullable=False)
    mongo_id = db.Column(VARCHAR(255), primary_key=True, unique=True, nullable=False)

    # Changed to UUID type for foreign key
    user_uuid = db.Column(UUID(255), db.ForeignKey('users.uuid'), nullable=False)
    username = db.Column(db.String(255), db.ForeignKey('users.username'), nullable=False)

    post = db.Column(db.Text, nullable=False)
    post_status = db.Column(db.String(20), nullable=False, default="active")  # Changed to string
    sync_at = db.Column(db.DateTime, default=datetime.utcnow)
    date_post_created = db.Column(db.DateTime, default=datetime.utcnow)
    date_post_modified = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships updated for UUID
    user = db.relationship('User', backref='posts', foreign_keys=[user_uuid])
    user_by_username = db.relationship('User', foreign_keys=[username], viewonly=True)

    def __repr__(self):
        return f"<Post id={self.id} user_uuid={self.user_uuid} username={self.username}>"
    
class AdminRole(db.Model):
    __tablename__ = 'admin_roles'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    description = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AdminUser(db.Model):
    __tablename__ = 'admin_users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100))
    role_id = db.Column(db.Integer, db.ForeignKey('admin_roles.id'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    role = db.relationship('AdminRole', backref='users')

class AdminLog(db.Model):
    __tablename__ = 'admin_logs'
    id = db.Column(db.Integer, primary_key=True)
    admin_id = db.Column(db.Integer, db.ForeignKey('admin_users.id'))
    action = db.Column(db.String(255), nullable=False)
    target_type = db.Column(db.String(50))
    target_id = db.Column(db.String(50))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    details = db.Column(db.Text)

    admin = db.relationship('AdminUser', backref='logs')

class ModerationAction(db.Model):
    __tablename__ = 'moderation_actions'
    id = db.Column(db.Integer, primary_key=True)
    admin_id = db.Column(db.Integer, db.ForeignKey('admin_users.id'))
    action = db.Column(db.String(50))
    target_type = db.Column(db.String(50))
    target_id = db.Column(db.String(50))
    reason = db.Column(db.String(255))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    admin = db.relationship('AdminUser', backref='moderation_actions')