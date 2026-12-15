from uuid import uuid4

from fastapi.testclient import TestClient

import main

client = TestClient(main.app)
WORKSPACE = str(uuid4())
OTHER_WORKSPACE = str(uuid4())
HEADERS = {"X-Workspace-Key": WORKSPACE}
NOTE_ID = "11111111-1111-4111-8111-111111111111"


class EmptyTable:
    def update(self, _values):
        return self

    def delete(self):
        return self

    def eq(self, _column, _value):
        return self

    def select(self, _columns):
        return self

    def execute(self):
        return type("Result", (), {"data": []})()


class EmptyDatabase:
    def table(self, _name):
        return EmptyTable()


def test_health_and_root():
    assert client.get("/health").status_code == 200
    assert client.get("/").json()["name"] == "Case Notes API"


def test_workspace_key_required_and_validated():
    assert client.get("/notes").status_code == 400
    assert client.get("/notes", headers={"X-Workspace-Key": "invalid"}).status_code == 400
    assert main.workspace_id(WORKSPACE) != main.workspace_id(OTHER_WORKSPACE)


def test_create_rejects_blank_title():
    response = client.post("/notes", headers=HEADERS, json={"title": "   "})
    assert response.status_code == 422


def test_create_rejects_invalid_status():
    response = client.post("/notes", headers=HEADERS, json={"title": "A clue", "status": "closed"})
    assert response.status_code == 422


def test_patch_rejects_empty_body_and_blank_title():
    assert client.patch(f"/notes/{NOTE_ID}", headers=HEADERS, json={}).status_code == 422
    assert client.patch(f"/notes/{NOTE_ID}", headers=HEADERS, json={"title": "  "}).status_code == 422


def test_missing_note_returns_404(monkeypatch):
    monkeypatch.setattr(main, "database", lambda: EmptyDatabase())
    assert client.patch(f"/notes/{NOTE_ID}", headers=HEADERS, json={"status": "solved"}).status_code == 404
    assert client.delete(f"/notes/{NOTE_ID}", headers=HEADERS).status_code == 404


def test_invalid_filter_is_rejected():
    assert client.get("/notes?status=closed", headers=HEADERS).status_code == 422


def test_chat_validates_input_and_needs_server_key(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    assert client.post("/chat/messages", headers=HEADERS, json={"message": " "}).status_code == 422
    assert client.post("/chat/messages", headers=HEADERS, json={"message": "Hello"}).status_code == 503
