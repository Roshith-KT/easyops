from fastapi.testclient import TestClient
from app.main import app


def test_health():
    with TestClient(app) as client:
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["ok"] is True


def test_login_session_shared_state_and_file():
    with TestClient(app) as client:
        login = client.post("/api/auth/login", json={"staff_id": "admin", "password": "ChangeMeNow123!"})
        assert login.status_code == 200
        assert "easyops_session" in client.cookies
        assert client.get("/api/auth/me").status_code == 200
        saved = client.put("/api/state/easyops-test-v1", json={"value": [{"id": "one"}]})
        assert saved.status_code == 200
        assert client.get("/api/state").json()["easyops-test-v1"]["value"][0]["id"] == "one"
        uploaded = client.put("/api/files/catalogue/demo", files={"file": ("demo.txt", b"hello", "text/plain")})
        assert uploaded.status_code == 200
        assert client.get("/api/files/catalogue/demo").content == b"hello"
        assert client.post("/api/auth/logout").status_code == 204
        assert client.get("/api/auth/me").status_code == 401
