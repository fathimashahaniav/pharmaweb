# Utils Layer
# Contains helper functions for common operations
# Particularly useful for ObjectId conversion

from bson import ObjectId
from datetime import datetime

def convert_object_id(doc):
    """
    Converts MongoDB ObjectId to string for JSON serialization.
    MongoDB returns _id as ObjectId, but JSON can't serialize it.
    
    Args:
        doc: MongoDB document (dict)
    
    Returns:
        Document with _id converted to string 'id'
    """
    if doc:
        doc['id'] = str(doc['_id'])
        doc.pop('_id', None)
        return doc
    return None

def convert_object_ids(docs):
    """
    Converts multiple MongoDB documents' ObjectId to string.
    
    Args:
        docs: List of MongoDB documents
    
    Returns:
        List of documents with _id converted to string 'id'
    """
    return [convert_object_id(doc) for doc in docs]

def get_timestamp():
    """Returns current timestamp in ISO format"""
    return datetime.utcnow().isoformat()
