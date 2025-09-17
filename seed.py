from app import create_app
from database import db
from models import Interest
from interests import INTERESTS

app = create_app()

def seed_interests():
    with app.app_context():
        for item in INTERESTS:
            existing = Interest.query.filter_by(name=item["name"]).first()
            if not existing:
                db.session.add(Interest(name=item["name"], sub_interests=item["sub_interests"]))
        db.session.commit()
        print("✅ Interests seeded successfully.")

if __name__ == "__main__":
    seed_interests()
