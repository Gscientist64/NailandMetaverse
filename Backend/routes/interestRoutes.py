from flask import Blueprint, jsonify
import psycopg2
from instance.config import DB_CONFIG  # Adjusted based on the project

interest_bp = Blueprint("interest", __name__)

@interest_bp.route("/interests", methods=["GET"])
def get_interests():
    conn = psycopg2.connect(**DB_CONFIG)
    cur = conn.cursor()
    cur.execute("SELECT id, name FROM interests")
    rows = cur.fetchall()
    cur.close()
    conn.close()

    interests = [{"id": row[0], "name": row[1]} for row in rows]
    return jsonify(interests), 200
