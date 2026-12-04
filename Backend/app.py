
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(
    app,
    origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "success": True,
        "message": "Flask API is running"
    })


@app.route("/api/contact", methods=["GET"])
def get_contact():
    return jsonify({
        "success": True,
        "message": "GET contact working"
    })


@app.route("/api/contact", methods=["POST", "OPTIONS"])
def contact():

    print("================================")
    print("POST /api/contact HIT")
    print("================================")

    # Handle browser CORS preflight
    if request.method == "OPTIONS":
        return "", 204

    print("Request content type:", request.content_type)
    print("Request data:", request.data)

    data = request.get_json(silent=True)

    print("JSON:", data)

    if not data:
        return jsonify({
            "success": False,
            "message": "No JSON data received"
        }), 400

    name = str(data.get("name", "")).strip()
    phone = str(data.get("phone", "")).strip()
    message = str(data.get("message", "")).strip()

    print("NAME:", name)
    print("PHONE:", phone)
    print("MESSAGE:", message)

    if not name:
        return jsonify({
            "success": False,
            "message": "Name is required"
        }), 400

    if not phone:
        return jsonify({
            "success": False,
            "message": "Phone is required"
        }), 400

    if not message:
        return jsonify({
            "success": False,
            "message": "Message is required"
        }), 400

    return jsonify({
        "success": True,
        "message": "POST request received successfully",
        "data": {
            "name": name,
            "phone": phone,
            "message": message
        }
    }), 200


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
