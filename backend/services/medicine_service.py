# Service Layer - Medicine Service
# Contains all medicine-related business logic
# Services are called by routes and interact with the database
# This layer implements the core business rules

from database import medicines_collection
from models import MedicineCreate, MedicineResponse
from utils import convert_object_ids
from bson import ObjectId

class MedicineService:
    """Service class for all medicine-related operations"""
    
    @staticmethod
    def add_medicine(medicine_data: MedicineCreate) -> dict:
        """
        Add a new medicine to the database.
        
        Args:
            medicine_data: MedicineCreate object with name, stock, priority, pharmacyName
        
        Returns:
            Created medicine document with generated ID
        """
        medicine_dict = medicine_data.dict()
        result = medicines_collection.insert_one(medicine_dict)
        
        # Retrieve and return the created document
        created_medicine = medicines_collection.find_one({"_id": result.inserted_id})
        created_medicine['id'] = str(created_medicine['_id'])
        created_medicine.pop('_id')
        
        return created_medicine
    
    @staticmethod
    def get_all_medicines() -> list:
        """
        Get all medicines sorted by priority (ascending).
        Priority 1 (emergency) appears first.
        
        Returns:
            List of medicines sorted by priority
        """
        # Find all medicines and sort by priority ascending (1, 2, 3)
        medicines = list(medicines_collection.find().sort("priority", 1))
        return convert_object_ids(medicines)
    
    @staticmethod
    def get_medicine_by_id(medicine_id: str) -> dict:
        """
        Get a specific medicine by ID.
        
        Args:
            medicine_id: MongoDB ObjectId as string
        
        Returns:
            Medicine document or None if not found
        """
        try:
            medicine = medicines_collection.find_one({"_id": ObjectId(medicine_id)})
            if medicine:
                medicine['id'] = str(medicine['_id'])
                medicine.pop('_id')
            return medicine
        except:
            return None
    
    @staticmethod
    def get_medicine_by_name(name: str) -> dict:
        """
        Get a medicine by its name.
        
        Args:
            name: Medicine name
        
        Returns:
            Medicine document or None if not found
        """
        medicine = medicines_collection.find_one({"name": name})
        if medicine:
            medicine['id'] = str(medicine['_id'])
            medicine.pop('_id')
        return medicine
    
    @staticmethod
    def update_stock(medicine_id: str, new_stock: int) -> bool:
        """
        Update medicine stock level.
        
        Args:
            medicine_id: MongoDB ObjectId as string
            new_stock: New stock quantity
        
        Returns:
            True if update successful, False otherwise
        """
        try:
            result = medicines_collection.update_one(
                {"_id": ObjectId(medicine_id)},
                {"$set": {"stock": new_stock}}
            )
            return result.modified_count > 0
        except:
            return False
