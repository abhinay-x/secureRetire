"""
extensions.py – Instantiate Flask extensions once; imported everywhere.

Keeps circular-import issues at bay by separating extension instances
from the application factory.
"""

from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_cors import CORS

db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()
cors = CORS()
