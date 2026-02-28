# Routes Layer - Order Routes
# Defines HTTP endpoints for order operations
# Routes handle incoming requests and call OrderService for business logic
# Manages request/response conversion

from fastapi import APIRouter, HTTPException, status
from models import OrderCreate
from services.order_service import OrderService

# Create a router for order endpoints
router = APIRouter(
    prefix="/orders",
    tags=["orders"]
)

@router.get("", response_model=list)
async def get_all_orders():
    """
    GET /orders
    Fetch all orders sorted so emergency orders appear first.
    
    Returns:
        List of orders with isEmergency=True appearing first
    """
    return OrderService.get_all_orders()

@router.post("/{medicine_id}", response_model=dict)
async def create_order(medicine_id: str, order: OrderCreate):
    """
    POST /order/{medicine_id}
    Create an order for a medicine with business logic.
    
    Business Logic:
    - Find the medicine by ID
    - If priority == 1, mark isEmergency = True
    - Save order with status = "Confirmed"
    
    Request body:
    {
        "medicineName": "Aspirin"
    }
    
    Returns:
        Created order with isEmergency and status fields
    """
    try:
        created_order = OrderService.create_order(order)
        
        if "error" in created_order:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=created_order["error"]
            )
        
        return created_order
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create order: {str(e)}"
        )

@router.get("/{order_id}", response_model=dict)
async def get_order(order_id: str):
    """
    GET /orders/{order_id}
    Get a specific order by ID.
    
    Returns:
        Order details or 404 if not found
    """
    order = OrderService.get_order_by_id(order_id)
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )
    return order

@router.put("/{order_id}/status", response_model=dict)
async def update_order_status(order_id: str, status: str):
    """
    PUT /orders/{order_id}/status?status=Processing
    Update order status.
    
    Returns:
        Success message or 404 if order not found
    """
    success = OrderService.update_order_status(order_id, status)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )
    return {"message": "Order status updated", "status": status}
