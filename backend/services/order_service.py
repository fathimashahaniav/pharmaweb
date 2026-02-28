# Service Layer - Order Service
# Contains all order-related business logic
# Implements the rule: if medicine priority == 1, mark isEmergency = True
# Creates orders with "Confirmed" status

from database import orders_collection, medicines_collection
from models import OrderCreate
from utils import convert_object_ids, get_timestamp
from bson import ObjectId

class OrderService:
    """Service class for all order-related operations"""
    
    @staticmethod
    def create_order(order_data: OrderCreate) -> dict:
        """
        Create a new order with business logic.
        
        Key Business Logic:
        - If medicine has priority == 1 (emergency), set isEmergency = True
        - Status is always set to "Confirmed"
        
        Args:
            order_data: OrderCreate object with medicineName
        
        Returns:
            Created order document
        """
        # Find the medicine in database
        medicine = medicines_collection.find_one(
            {"name": order_data.medicineName}
        )
        
        if not medicine:
            return {"error": "Medicine not found", "status": "Failed"}
        
        # Business Logic: Check if this is an emergency medicine (priority == 1)
        is_emergency = medicine.get("priority") == 1
        
        # Create order document
        order_doc = {
            "medicineName": order_data.medicineName,
            "isEmergency": is_emergency,
            "status": "Confirmed",
            "timestamp": get_timestamp(),
            "medicineId": str(medicine["_id"])  # Store reference to medicine
        }
        
        # Insert into database
        result = orders_collection.insert_one(order_doc)
        
        # Retrieve and return the created document
        created_order = orders_collection.find_one({"_id": result.inserted_id})
        created_order['id'] = str(created_order['_id'])
        created_order.pop('_id')
        
        return created_order
    
    @staticmethod
    def get_all_orders() -> list:
        """
        Get all orders sorted by emergency status.
        Emergency orders (isEmergency = True) appear first.
        
        Returns:
            List of orders with emergency orders first
        """
        # Sort by isEmergency descending (True first = 1, False = 0)
        orders = list(orders_collection.find().sort("isEmergency", -1))
        return convert_object_ids(orders)
    
    @staticmethod
    def get_order_by_id(order_id: str) -> dict:
        """
        Get a specific order by ID.
        
        Args:
            order_id: MongoDB ObjectId as string
        
        Returns:
            Order document or None if not found
        """
        try:
            order = orders_collection.find_one({"_id": ObjectId(order_id)})
            if order:
                order['id'] = str(order['_id'])
                order.pop('_id')
            return order
        except:
            return None
    
    @staticmethod
    def update_order_status(order_id: str, status: str) -> bool:
        """
        Update order status.
        
        Args:
            order_id: MongoDB ObjectId as string
            status: New status (e.g., "Confirmed", "Processing", "Delivered")
        
        Returns:
            True if update successful, False otherwise
        """
        try:
            result = orders_collection.update_one(
                {"_id": ObjectId(order_id)},
                {"$set": {"status": status}}
            )
            return result.modified_count > 0
        except:
            return False
