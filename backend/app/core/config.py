from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "DAN LANG OS API"
    database_url: str = "sqlite:///./dan_lang_os.db"


@lru_cache
def get_settings() -> Settings:
    return Settings()
