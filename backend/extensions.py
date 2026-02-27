"""
extensions.py – Instantiate Flask extensions once; imported everywhere.

Keeps circular-import issues at bay by separating extension instances
from the application factory.
"""

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS

db = SQLAlchemy()
jwt = JWTManager()
cors = CORS()

# Flask-Migrate is optional – if it's not installed or causes issues,
# we fall back to db.create_all() in the app factory.
try:
    from flask_migrate import Migrate
    migrate = Migrate()
except Exception:
    migrate = None
