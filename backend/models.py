# Models Layer
# Defines data schemas using Pydantic for request/response validation
# This ensures type safety and automatic API documentation

from pydantic import BaseModel
from typing import Optional

# Medicine Request Schema - for creating/updating medicines
class MedicineCreate(BaseModel):
    name: str
    stock: int
    priority: int  # 1 = emergency, 2 = medium, 3 = normal
    pharmacyName: str

# Medicine Response Schema - returned to client
class MedicineResponse(BaseModel):
    id: str  # MongoDB ObjectId as string
    name: str
    stock: int
    priority: int
    pharmacyName: str

# Order Request Schema - for creating orders
class OrderCreate(BaseModel):
    medicineName: str

# Order Response Schema - returned to client
class OrderResponse(BaseModel):
    id: str  # MongoDB ObjectId as string
    medicineName: str
    isEmergency: bool
    status: str
    timestamp: Optional[str] = None
