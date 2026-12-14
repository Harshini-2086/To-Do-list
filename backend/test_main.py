from fastapi.testclient import TestClient

import main

client = TestClient(main.app)
NOTE_ID = "11111111-1111-4111-8111-111111111111"


class EmptyTable:
    """Only the methods needed by missing-note checks."""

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


def test_health():
    assert client.get("/health").status_code == 200


def test_create_rejects_blank_title():
    response = client.post("/notes", json={"title": "   ", "status": "new"})
    assert response.status_code == 422
    assert "Title cannot be blank" in str(response.json())


def test_create_rejects_invalid_status():
    response = client.post("/notes", json={"title": "A clue", "status": "closed"})
    assert response.status_code == 422


def test_patch_rejects_empty_body_and_blank_title():
    assert client.patch(f"/notes/{NOTE_ID}", json={}).status_code == 422
    assert client.patch(f"/notes/{NOTE_ID}", json={"title": "  "}).status_code == 422


def test_missing_note_returns_404(monkeypatch):
    monkeypatch.setattr(main, "database", lambda: EmptyDatabase())
    assert client.patch(f"/notes/{NOTE_ID}", json={"status": "solved"}).status_code == 404
    assert client.delete(f"/notes/{NOTE_ID}").status_code == 404


def test_invalid_filter_is_rejected():
    assert client.get("/notes?status=closed").status_code == 422
