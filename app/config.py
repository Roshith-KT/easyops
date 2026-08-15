from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    environment: str = "development"
    secret_key: str = "development-only-change-me"
    database_url: str = "sqlite:///./easyops.db"
    session_hours: int = 12
    bootstrap_admin_id: str = "admin"
    bootstrap_admin_password: str = "ChangeMeNow123!"
    bootstrap_admin_name: str = "System Administrator"
    max_upload_mb: int = 10
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def production(self) -> bool:
        return self.environment.lower() == "production"

    @property
    def sqlalchemy_url(self) -> str:
        url = self.database_url
        return url.replace("postgres://", "postgresql+psycopg://", 1).replace("postgresql://", "postgresql+psycopg://", 1)


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

