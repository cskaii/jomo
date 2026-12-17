"""Signed, short-lived identities for the explicitly enabled local demo."""

import hashlib
import hmac
import time
from uuid import UUID, uuid4

from app.core.config import get_settings


def create_dev_token(user_id: UUID | None = None) -> str:
    settings = get_settings()
    if not settings.dev_auth_allowed:
        raise ValueError("Development authentication is disabled")
    identity = user_id or uuid4()
    expires_at = int(time.time()) + 86400
    message = f"{identity}.{expires_at}"
    signature = hmac.new(settings.DEV_AUTH_SECRET.get_secret_value().encode(),
                         message.encode(), hashlib.sha256).hexdigest()
    return f"dev-user-{message}.{signature}"


def verify_dev_token(token: str) -> UUID | None:
    settings = get_settings()
    if not settings.dev_auth_allowed or not token.startswith("dev-user-"):
        return None
    parts = token.removeprefix("dev-user-").split(".")
    if len(parts) != 3:
        return None
    identity, expiry, signature = parts
    try:
        user_id = UUID(identity)
        expires_at = int(expiry)
    except ValueError:
        return None
    if str(user_id) != identity or not expiry.isascii() or not expiry.isdigit():
        return None
    if expires_at <= time.time() or expires_at > time.time() + 86400:
        return None
    expected = hmac.new(settings.DEV_AUTH_SECRET.get_secret_value().encode(),
                        f"{identity}.{expiry}".encode(), hashlib.sha256).hexdigest()
    return user_id if hmac.compare_digest(signature, expected) else None
