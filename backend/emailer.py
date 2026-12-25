
import logging
import os

import httpx
from fastapi import HTTPException

from email_guard import _assert_safe_email

logger = logging.getLogger(__name__)

EMAIL_FROM_NAME = "Aditi Marne Portfolio"
EMAIL_FROM_ADDRESS = os.environ.get(
    "RESEND_FROM", "onboarding@resend.dev"
)


async def send_email(
    *,
    to: list[str],
    subject: str,
    html: str,
    idempotency_key: str | None = None,
    reply_to: str | None = None,
) -> str:
    """Send an email using the Resend API."""

    _assert_safe_email(subject, html)

    api_key = os.environ.get("RESEND_API_KEY")
    if not api_key:
        raise HTTPException(503, "Resend email is not configured")

    payload = {
        "from": f"{EMAIL_FROM_NAME} <{EMAIL_FROM_ADDRESS}>",
        "to": to,
        "subject": subject,
        "html": html,
    }

    if reply_to:
        payload["reply_to"] = reply_to

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    if idempotency_key:
        headers["Idempotency-Key"] = idempotency_key

    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                "https://api.resend.com/emails",
                headers=headers,
                json=payload,
            )
    except httpx.RequestError:
        logger.exception("Could not connect to Resend")
        raise HTTPException(502, "Could not connect to email service")

    try:
        result = resp.json()
    except ValueError:
        result = {}

    if resp.status_code in (200, 201, 202):
        email_id = result.get("id")
        if email_id:
            return email_id

        logger.error("Resend returned no email ID: %s", result)
        raise HTTPException(502, "Email service returned an invalid response")

    logger.error(
        "Resend error: status=%s response=%s",
        resp.status_code,
        result,
    )

    if resp.status_code == 429:
        raise HTTPException(429, "Resend sending limit reached")

    if resp.status_code == 401:
        raise HTTPException(503, "Resend API key is invalid")

    if resp.status_code == 422:
        raise HTTPException(422, "Resend rejected the email")

    raise HTTPException(502, "Failed to send email")
