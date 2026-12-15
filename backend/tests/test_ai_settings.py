from backend.app.config import settings


def test_openai_settings_are_available():
    assert hasattr(settings, "OPENAI_API_KEY")
    assert hasattr(settings, "OPENAI_BASE_URL")
    assert hasattr(settings, "OPENAI_MODEL")
