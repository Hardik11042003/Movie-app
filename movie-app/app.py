from flask import Flask, request, jsonify
from flask_mysqldb import MySQL
from flask_cors import CORS
import bcrypt
import jwt
import datetime
import config

app = Flask(__name__)

# Allow React frontend
CORS(app, origins=["http://localhost:5173"])

db = mysql.connector.connect(
    host="localhost",
    user="root",  # change if you created a new MySQL user
    password="Root1234",  # your MySQL password
    database="login_system"
)

mysql = MySQL(app)

SECRET_KEY = config.SECRET_KEY


# ==============================
# SIGNUP API
# ==============================

@app.route('/api/signup', methods=['POST'])
def signup():

    data = request.json

    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    cur = mysql.connection.cursor()

    cur.execute(
        "INSERT INTO users (username,email,password) VALUES (%s,%s,%s)",
        (username, email, hashed_password)
    )

    mysql.connection.commit()
    cur.close()

    return jsonify({
        "message": "User registered successfully"
    })


# ==============================
# LOGIN API
# ==============================

@app.route('/api/login', methods=['POST'])
def login():

    data = request.json

    email = data.get('email')
    password = data.get('password')

    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM users WHERE email=%s", (email,))
    user = cur.fetchone()
    cur.close()

    if user:

        stored_password = user[3]

        if bcrypt.checkpw(password.encode('utf-8'), stored_password):

            token = jwt.encode({
                "user_id": user[0],
                "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
            }, SECRET_KEY, algorithm="HS256")

            return jsonify({
                "message": "Login successful",
                "token": token,
                "username": user[1]
            })

    return jsonify({"message": "Invalid credentials"}), 401


# ==============================
# PROTECTED ROUTE
# ==============================

@app.route('/api/dashboard', methods=['GET'])
def dashboard():

    auth_header = request.headers.get("Authorization")
    
    if not auth_header:
        return jsonify({"message": "Token missing"}), 401
    
    token = auth_header.replace("Bearer ", "") if auth_header.startswith("Bearer ") else auth_header

    try:
        decoded = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

        return jsonify({
            "message": "Welcome to dashboard",
            "user_id": decoded["user_id"]
        })

    except:
        return jsonify({"message": "Token invalid"}), 401


# ==============================
# RUN SERVER
# ==============================

if __name__ == "__main__":
    app.run(debug=True)