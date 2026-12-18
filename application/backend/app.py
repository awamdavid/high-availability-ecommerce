
from pathlib import Path
from flask import Flask, jsonify, send_from_directory

# Locate the frontend directory
FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

# Initialise Flask
app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIR),
    static_url_path=""
)

# Product data
products = [
    {
        "id": 1,
        "name": "Laptop",
        "price": 450000
    },
    {
        "id": 2,
        "name": "Smartphone",
        "price": 250000
    },
    {
        "id": 3,
        "name": "Headphones",
        "price": 35000
    },
    {
        "id": 4,
        "name": "Keyboard",
        "price": 20000
    }
]

# Homepage
@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


# Health check
@app.route("/health")
def health():
    return jsonify({"status": "healthy"}), 200


# Product API
@app.route("/api/products")
def get_products():
    return jsonify(products), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
