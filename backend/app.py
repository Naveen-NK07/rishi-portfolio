from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_connection
from mailer import send_review_email   

app = Flask(__name__)
CORS(app)

#frontend and backend connection point (1)
@app.route("/api/reviews", methods=["GET"])

def get_reviews():
    conn = get_connection()   #backend and database connection start
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM reviews ORDER BY id DESC")
    reviews = cursor.fetchall()
    cursor.close()
    conn.close()              #database connection close
    return jsonify(reviews)

#frontend and backend connection point (2)
@app.route("/api/reviews", methods=["POST"])

def add_review():
    data = request.get_json()
    conn = get_connection()    #backend and database connection start
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO reviews (name, email, rating, comment) VALUES (%s, %s, %s, %s)",
        (data["name"], data["email"], data["rating"], data["comment"])
    )
    conn.commit()
    cursor.close()
    conn.close()             #backend and database connection close




    # EMAIL (notification)
    send_review_email(data["name"], data["email"], data["rating"], data["comment"])

    return jsonify({"message": " Review added and email sent successfully!"})



if __name__ == "__main__":
    app.run(port=5000, debug=True)
