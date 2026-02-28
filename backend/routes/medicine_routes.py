# Routes Layer - Medicine Routes
# Defines HTTP endpoints for medicine operations
# Routes act as the API interface, calling services for business logic
# Handles request validation and response formatting

from fastapi import APIRouter, HTTPException, status
from models import MedicineCreate, MedicineResponse
from services.medicine_service import MedicineService

# Create a router for medicine endpoints
router = APIRouter(
    prefix="/medicines",
    tags=["medicines"]
)

@router.get("", response_model=list)
async def get_all_medicines():
    """
    GET /medicines
    Fetch all medicines sorted by priority (emergency first).
    
    Returns:
        List of medicines ordered by priority ascending (1 = emergency first)
    """
    return MedicineService.get_all_medicines()

@router.post("/add-medicine", response_model=dict)
async def add_medicine(medicine: MedicineCreate):
    """
    POST /add-medicine
    Add a new medicine to the pharmacy database.
    
    Request body:
    {
        "name": "Aspirin",
        "stock": 100,
        "priority": 2,
        "pharmacyName": "Main Pharmacy"
    }
    
    Returns:
        Created medicine with generated ID
    """
    try:
        created_medicine = MedicineService.add_medicine(medicine)
        return created_medicine
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to add medicine: {str(e)}"
        )

@router.get("/{medicine_id}", response_model=dict)
async def get_medicine(medicine_id: str):
    """
    GET /medicines/{medicine_id}
    Get a specific medicine by ID.
    
    Returns:
        Medicine details or 404 if not found
    """
    medicine = MedicineService.get_medicine_by_id(medicine_id)
    if not medicine:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Medicine not found"
        )
    return medicine
