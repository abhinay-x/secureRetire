"""
app.py – Application factory for SecureRetire backend.

Creates and configures the Flask application, registers extensions
and blueprints, and sets up structured logging.

Run locally
-----------
    flask run --debug          # development
    gunicorn app:app           # production (Linux/macOS)
"""

import logging
import sys

from flask import Flask, jsonify

from config import Config
from extensions import cors, db, jwt, migrate


def create_app() -> Flask:
    """Application factory – called once at startup."""

    # ── Logging ─────────────────────────────────────────────
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
        stream=sys.stdout,
    )
    logger = logging.getLogger(__name__)

    # ── Flask instance ──────────────────────────────────────
    app = Flask(__name__)
    app.config.from_object(Config)

    # ── Initialise extensions ───────────────────────────────
    db.init_app(app)
    if migrate is not None:
        migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app, resources={r"/*": {"origins": Config.CORS_ORIGINS}})

    # ── Create tables automatically ─────────────────────────
    with app.app_context():
        # Import models so SQLAlchemy knows about them
        import models  # noqa: F401
        db.create_all()
        logger.info("Database tables ensured")

    # ── Register blueprints ─────────────────────────────────
    from routes.auth import auth_bp
    from routes.user import user_bp
    from routes.simulation import simulation_bp
    from routes.fraud import fraud_bp
    from routes.dev import dev_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(simulation_bp)
    app.register_blueprint(fraud_bp)
    app.register_blueprint(dev_bp)

    # ── Global error handlers ───────────────────────────────
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({"error": "Bad request", "detail": str(error)}), 400

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Resource not found"}), 404

    @app.errorhandler(405)
    def method_not_allowed(error):
        return jsonify({"error": "Method not allowed"}), 405

    @app.errorhandler(500)
    def internal_error(error):
        logger.exception("Unhandled server error")
        return jsonify({"error": "Internal server error"}), 500

    # ── JWT error overrides (JSON only, no HTML) ────────────
    @jwt.unauthorized_loader
    def missing_token(reason):
        return jsonify({"error": "Authorization required", "detail": reason}), 401

    @jwt.invalid_token_loader
    def invalid_token(reason):
        return jsonify({"error": "Invalid token", "detail": reason}), 422

    @jwt.expired_token_loader
    def expired_token(jwt_header, jwt_payload):
        return jsonify({"error": "Token has expired"}), 401

    @jwt.revoked_token_loader
    def revoked_token(jwt_header, jwt_payload):
        return jsonify({"error": "Token has been revoked"}), 401

    # ── Root route ──────────────────────────────────────────
    @app.route("/")
    def index():
        return jsonify({
            "service": "SecureRetire API",
            "version": "1.0.0",
            "status": "running",
        })

    logger.info("SecureRetire API initialised")
    return app


# ── Module-level app instance for `flask run` / gunicorn ────
app = create_app()


if __name__ == "__main__":
    app.run(debug=True, port=5000)
