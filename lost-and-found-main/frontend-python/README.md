# FindIt Flask frontend starter

This is a separate Python/Flask frontend folder; the original React frontend and Node backend are untouched.

## Setup
1. Install Python 3.10+.
2. From this folder: `python -m venv .venv`
3. Activate: Windows `\.venv\Scripts\activate` (or macOS/Linux `source .venv/bin/activate`)
4. Install: `pip install -r requirements.txt`
5. Start your existing Node backend at `http://localhost:5000`.
6. Run: `python app.py`
7. Open `http://localhost:8000`.

API base defaults to `http://localhost:5000/api`. Set `API_BASE_URL` if needed.
The listings endpoints are public in the provided backend. Reporting is currently UI-only until we implement login/token handling and verify the backend payload schemas.
