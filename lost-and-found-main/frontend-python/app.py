import os
import requests
from flask import Flask, render_template, request

app = Flask(__name__)
API_BASE = os.environ.get("API_BASE_URL", "http://localhost:5000/api")

@app.route("/")
def home():
    return render_template("index.html", api_base=API_BASE)

@app.route("/lost-items")
def lost_items():
    return render_template("items.html", title="Lost Items", api_path="/lostItem", api_base=API_BASE)

@app.route("/found-items")
def found_items():
    return render_template("items.html", title="Found Items", api_path="/found-items", api_base=API_BASE)

@app.route("/report")
def report():
    return render_template("report.html", api_base=API_BASE)

if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("FLASK_PORT", 8000)))
