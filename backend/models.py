"""
models.py – SQLAlchemy ORM models for SecureRetire.

Tables
------
- User          : core user + financial profile
- AuditLog      : immutable trail for every engine computation
- LoginActivity : per-login metadata for fraud / anomaly analysis
"""

from datetime import datetime, timezone
from extensions import db


class User(db.Model):
    """Application user with embedded financial profile."""

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.Text, nullable=False)
    role = db.Column(db.String(20), nullable=False, default="user")  # user | admin

    # ── Financial profile (nullable until /user/profile is called) ──
    age = db.Column(db.Integer)
    income = db.Column(db.Float)
    expenses = db.Column(db.Float)
    savings = db.Column(db.Float)
    dependents = db.Column(db.Integer)
    liabilities = db.Column(db.Float)

    # ── Encrypted sensitive data ────────────────────────────
    encrypted_health_data = db.Column(db.Text)

    # ── Metadata ────────────────────────────────────────────
    created_at = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    # ── Relationships ───────────────────────────────────────
    audit_logs = db.relationship("AuditLog", backref="user", lazy="dynamic")
    login_activities = db.relationship("LoginActivity", backref="user", lazy="dynamic")

    def __repr__(self) -> str:
        return f"<User {self.email}>"


class AuditLog(db.Model):
    """Immutable record created after every engine computation."""

    __tablename__ = "audit_logs"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)

    risk_score = db.Column(db.Float)
    sustainability_score = db.Column(db.Float)
    fraud_score = db.Column(db.Float)

    event_type = db.Column(db.String(50), nullable=False)  # risk | retirement | life_event | fraud
    timestamp = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    def __repr__(self) -> str:
        return f"<AuditLog {self.event_type} user={self.user_id}>"


class LoginActivity(db.Model):
    """Tracks every login attempt for anomaly detection."""

    __tablename__ = "login_activities"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    ip_address = db.Column(db.String(45))       # IPv6-ready
    device_info = db.Column(db.Text)
    timestamp = db.Column(
        db.DateTime,
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    def __repr__(self) -> str:
        return f"<LoginActivity user={self.user_id} ip={self.ip_address}>"
