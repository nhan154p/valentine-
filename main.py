from flask import Flask, render_template, request, jsonify
import uuid
import json
from pathlib import Path

app = Flask(__name__)
DATA_FILE = Path("data.json")

def load_data():
    if DATA_FILE.exists():
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

def save_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")

@app.route("/api/create-gift", methods=["POST"])
def create_gift():
    data = request.json
    gift_id = str(uuid.uuid4())[:8]
    
    gift_data = {
        "from": data.get("from"),
        "to": data.get("to"),
        "message": data.get("message")
    }
    
    all_data = load_data()
    all_data[gift_id] = gift_data
    save_data(all_data)
    
    return jsonify({"gift_id": gift_id})

@app.route("/api/gift/<gift_id>", methods=["GET"])
def get_gift(gift_id):
    all_data = load_data()
    if gift_id in all_data:
        return jsonify(all_data[gift_id])
    return jsonify({"error": "Not found"}), 404

@app.route("/gift/<gift_id>", methods=["GET"])
def reveal_gift(gift_id):
    return render_template("reveal.html", gift_id=gift_id)

@app.route("/share/<gift_id>", methods=["GET"])
def share_page(gift_id):
    return render_template("share.html", gift_id=gift_id)

if __name__ == "__main__":
    app.run(debug=True)
