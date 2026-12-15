import os
from unittest.mock import MagicMock

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy.exc import OperationalError

os.environ.setdefault("DATABASE_URL", "postgresql+psycopg://test:test@localhost:5432/test")

from app.core.config import Settings
from app.main import create_app


@pytest.fixture
def client():
    settings = Settings(app_env="test", database_url=os.environ["DATABASE_URL"])
    with TestClient(create_app(settings)) as test_client:
        yield test_client


def test_health(client):
    assert client.get("/api/v1/health").json() == {"status": "ok", "service": "tea-party-api"}


def test_ready_with_mock_database(client):
    engine = MagicMock()
    client.app.state.engine = engine
    assert client.get("/api/v1/ready").json()["status"] == "ready"
    engine.connect.assert_called_once()


def test_unavailable_database(client):
    engine = MagicMock()
    engine.connect.side_effect = OperationalError("SELECT 1", None, Exception("test"))
    client.app.state.engine = engine
    response = client.get("/api/v1/ready")
    assert response.status_code == 503
    assert response.json()["error"]["message"] == "Database unavailable"


def test_not_found(client):
    response = client.get("/missing")
    assert response.status_code == 404
    assert response.json()["error"]["code"] == "http_404"


def test_cors(client):
    response = client.get("/api/v1/health", headers={"Origin": "http://localhost:5173"})
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
    denied = client.get("/api/v1/health", headers={"Origin": "https://unapproved.example"})
    assert "access-control-allow-origin" not in denied.headers


def test_invalid_database_driver():
    with pytest.raises(ValidationError):
        Settings(database_url="sqlite:///test.db")


def test_reject_wildcard_cors():
    with pytest.raises(ValidationError):
        Settings(database_url=os.environ["DATABASE_URL"], cors_origins=["*"])
