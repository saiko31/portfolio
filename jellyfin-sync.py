#!/usr/bin/env python3
"""Syncs latest Jellyfin playback state to live/jellyfin.json without exposing tokens."""

from __future__ import annotations

import hashlib
import json
import os
import re
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ALLOWED_TYPES = {"Movie", "Episode", "Audio"}
TIMEOUT_SECONDS = 8


def load_dotenv(path: Path) -> None:
    """Load key=value pairs from .env if not already set in the environment."""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def jf_request(base_url: str, api_key: str, path: str) -> bytes:
    """Perform an authenticated GET request against the Jellyfin REST API."""
    url = f"{base_url.rstrip('/')}{path}"
    req = urllib.request.Request(
        url,
        headers={
            "X-Emby-Token": api_key,
            "Accept": "application/json",
            "User-Agent": "portfolio-jellyfin-sync/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as resp:
        return resp.read()


def jf_json(base_url: str, api_key: str, path: str) -> object:
    return json.loads(jf_request(base_url, api_key, path).decode("utf-8"))


def resolve_user_id(base_url: str, api_key: str, configured_user: str) -> str:
    """Resolve a Jellyfin user ID from a 32-hex ID, username, or first available user."""
    if re.fullmatch(r"[0-9a-fA-F]{32}", configured_user):
        return configured_user

    users = jf_json(base_url, api_key, "/Users")
    if not isinstance(users, list) or not users:
        raise RuntimeError("No Jellyfin users returned from /Users")

    if configured_user:
        target = configured_user.lower()
        for user in users:
            if str(user.get("Name", "")).lower() == target:
                return str(user["Id"])
        raise RuntimeError(f"Jellyfin user '{configured_user}' not found")

    return str(users[0]["Id"])


def format_item(item: dict, is_playing: bool) -> dict:
    """Normalize a Jellyfin Movie, Episode, or Audio item into public display fields."""
    kind = item.get("Type", "")
    name = str(item.get("Name") or "Unknown")

    if kind == "Episode":
        series = str(item.get("SeriesName") or "").strip()
        season = item.get("ParentIndexNumber")
        episode = item.get("IndexNumber")
        ep_code = (
            f"S{int(season):02d}E{int(episode):02d}"
            if isinstance(season, int) and isinstance(episode, int)
            else ""
        )
        title = " · ".join(part for part in (series, ep_code) if part) or name
        subtitle = name if series else ""
        poster_item_id = item.get("SeriesId") or item.get("Id")
    elif kind == "Audio":
        artists = ", ".join(str(a) for a in (item.get("Artists") or []) if a)
        album = str(item.get("Album") or "").strip()
        title = name
        subtitle = " — ".join(part for part in (artists, album) if part)
        poster_item_id = item.get("AlbumId") or item.get("Id")
    else:
        year = item.get("ProductionYear")
        title = name
        subtitle = f"Movie ({year})" if year else "Movie"
        poster_item_id = item.get("Id")

    played_at = ""
    if not is_playing:
        played_at = str((item.get("UserData") or {}).get("LastPlayedDate") or "")

    return {
        "title": title,
        "subtitle": subtitle,
        "kind": kind,
        "isPlaying": is_playing,
        "playedAt": played_at,
        "_posterItemId": str(poster_item_id or ""),
    }


def fetch_latest_activity(base_url: str, api_key: str, user_id: str) -> dict | None:
    """Return active session playback if present, otherwise most recently played item."""
    sessions = jf_json(base_url, api_key, "/Sessions")
    if isinstance(sessions, list):
        for session in sessions:
            if user_id and session.get("UserId") != user_id:
                continue
            now_playing = session.get("NowPlayingItem")
            if isinstance(now_playing, dict) and now_playing.get("Type") in ALLOWED_TYPES:
                return format_item(now_playing, is_playing=True)

    query = urllib.parse.urlencode(
        {
            "SortBy": "DatePlayed",
            "SortOrder": "Descending",
            "Recursive": "true",
            "IncludeItemTypes": "Movie,Episode,Audio",
            "Limit": "5",
            "Fields": "SeriesName,Artists,Album,ProductionYear,UserData",
        }
    )
    data = jf_json(base_url, api_key, f"/Users/{urllib.parse.quote(user_id)}/Items?{query}")
    items = data.get("Items") if isinstance(data, dict) else None
    if isinstance(items, list):
        for item in items:
            if item.get("Type") not in ALLOWED_TYPES:
                continue
            last_played = (item.get("UserData") or {}).get("LastPlayedDate")
            if last_played:
                return format_item(item, is_playing=False)
    return None


def atomic_write_bytes(dest: Path, content: bytes) -> None:
    """Write bytes atomically via temp file with world-readable (0644) permissions for Nginx."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    os.chmod(dest.parent, 0o755)
    with tempfile.NamedTemporaryFile(dir=dest.parent, delete=False) as tmp:
        tmp.write(content)
        tmp_path = Path(tmp.name)
    os.chmod(tmp_path, 0o644)
    os.replace(tmp_path, dest)


def sync_poster(
    base_url: str,
    api_key: str,
    poster_item_id: str,
    live_dir: Path,
    previous_hash: str,
) -> tuple[str, str]:
    """Download poster locally only when item changes; return (public_path, hash)."""
    if not poster_item_id:
        return "", ""

    poster_hash = hashlib.sha256(poster_item_id.encode("utf-8")).hexdigest()[:12]
    poster_file = live_dir / "poster.jpg"

    if poster_hash == previous_hash and poster_file.is_file():
        return f"live/poster.jpg?v={poster_hash}", poster_hash

    try:
        img_bytes = jf_request(
            base_url,
            api_key,
            f"/Items/{urllib.parse.quote(poster_item_id)}/Images/Primary?maxWidth=240&quality=85",
        )
        atomic_write_bytes(poster_file, img_bytes)
        return f"live/poster.jpg?v={poster_hash}", poster_hash
    except (urllib.error.URLError, urllib.error.HTTPError, OSError):
        if poster_file.is_file() and poster_hash == previous_hash:
            return f"live/poster.jpg?v={poster_hash}", poster_hash
        return "", ""


def main() -> int:
    root = Path(__file__).resolve().parent
    load_dotenv(root / ".env")

    base_url = os.environ.get("JELLYFIN_URL", "").strip()
    api_key = os.environ.get("JELLYFIN_API_KEY", "").strip()
    configured_user = os.environ.get("JELLYFIN_USER", "").strip()

    if not base_url or not api_key:
        return 0

    live_dir = root / "live"
    json_path = live_dir / "jellyfin.json"
    previous_hash = ""
    if json_path.is_file():
        try:
            previous_hash = str(json.loads(json_path.read_text(encoding="utf-8")).get("posterHash", ""))
        except (OSError, ValueError):
            previous_hash = ""

    user_id = resolve_user_id(base_url, api_key, configured_user)
    activity = fetch_latest_activity(base_url, api_key, user_id)
    if not activity:
        return 0

    poster_item_id = activity.pop("_posterItemId", "")
    poster_url, poster_hash = sync_poster(base_url, api_key, poster_item_id, live_dir, previous_hash)

    payload = {
        "title": activity["title"],
        "subtitle": activity["subtitle"],
        "kind": activity["kind"],
        "isPlaying": activity["isPlaying"],
        "playedAt": activity["playedAt"],
        "poster": poster_url,
        "posterHash": poster_hash,
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    atomic_write_bytes(json_path, (json.dumps(payload, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
