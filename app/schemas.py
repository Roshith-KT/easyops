from pydantic import BaseModel, Field


class LoginInput(BaseModel):
    staff_id: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=1, max_length=200)


class PasswordInput(BaseModel):
    current_password: str
    new_password: str = Field(min_length=10, max_length=200)


class StateInput(BaseModel):
    value: object


class UserSyncInput(BaseModel):
    users: list[dict]

