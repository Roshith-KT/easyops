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


class UserCreateInput(BaseModel):
    id: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=10, max_length=200)
    name: str = Field(default="", max_length=160)
    role: str = Field(default="Staff", max_length=160)
    department: str = Field(default="sales", max_length=80)
    stage: str = Field(default="all", max_length=80)
    phone: str = Field(default="", max_length=40)
    accessLabel: str = Field(default="", max_length=255)
    accessDepartments: list = Field(default_factory=list)
    menuAccess: list = Field(default_factory=list)
    admin: bool = False


class AdminPasswordInput(BaseModel):
    new_password: str = Field(min_length=10, max_length=200)


class UserUpdateInput(BaseModel):
    name: str | None = Field(default=None, max_length=160)
    role: str | None = Field(default=None, max_length=160)
    department: str | None = Field(default=None, max_length=80)
    stage: str | None = Field(default=None, max_length=80)
    phone: str | None = Field(default=None, max_length=40)
    accessLabel: str | None = Field(default=None, max_length=255)
    accessDepartments: list | None = None
    menuAccess: list | None = None
    admin: bool | None = None
    active: bool | None = None

