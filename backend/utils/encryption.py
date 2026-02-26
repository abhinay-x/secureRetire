"""
utils/encryption.py – Fernet-based field-level encryption for sensitive data.

Usage
-----
    from utils.encryption import encrypt_field, decrypt_field

    cipher = encrypt_field("diabetes, hypertension")
    plain  = decrypt_field(cipher)
"""

import logging
from cryptography.fernet import Fernet, InvalidToken
from config import Config

logger = logging.getLogger(__name__)

_key = Config.ENCRYPTION_KEY.encode() if Config.ENCRYPTION_KEY else Fernet.generate_key()
_fernet = Fernet(_key)


def encrypt_field(plaintext: str) -> str:
    """Encrypt a string and return the base64-encoded ciphertext."""
    if not plaintext:
        return ""
    token = _fernet.encrypt(plaintext.encode())
    logger.debug("Field encrypted successfully")
    return token.decode()


def decrypt_field(ciphertext: str) -> str:
    """Decrypt a base64-encoded ciphertext back to plaintext."""
    if not ciphertext:
        return ""
    try:
        plaintext = _fernet.decrypt(ciphertext.encode())
        logger.debug("Field decrypted successfully")
        return plaintext.decode()
    except InvalidToken:
        logger.error("Decryption failed – invalid token or corrupted data")
        return "[DECRYPTION_ERROR]"
