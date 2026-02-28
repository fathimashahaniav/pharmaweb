# Smart Pharmacy Priority System - Backend API

## 📋 Architecture Overview

This is a clean, modular backend built with FastAPI following **Separation of Concerns**:

```
backend/
├── main.py              ← FastAPI app entry point with router registration
├── database.py          ← MongoDB connection setup (isolated database layer)
├── models.py            ← Pydantic schemas for request/response validation
├── utils.py             ← Helper functions (ObjectId conversion, timestamps)
│
├── routes/              ← HTTP endpoints / API interface layer
│   ├── medicine_routes.py   → GET/POST /medicines endpoints
│   └── order_routes.py      → GET/POST /orders endpoints
│
└── services/            ← Business logic layer (rules, database operations)
    ├── medicine_service.py   → Medicine operations with priority sorting
    └── order_service.py      → Order operations with emergency detection
```

## 🎯 Architecture Layers Explained

### 1. **Database Layer** (`database.py`)
- Handles MongoDB connection
- Manages database and collection references
- Isolated from business logic

### 2. **Models Layer** (`models.py`)
- Pydantic schemas for API validation
- Type safety for request/response data
- Auto-generates API documentation

### 3. **Service Layer** (`services/`)
- Contains all **business logic**
- Handles database queries through collections
- Implements the priority/emergency rules
- Called by routes, never directly by clients

### 4. **Routes Layer** (`routes/`)
- REST API endpoints
- Request validation and error handling
- Calls services and returns responses
- Clean separation from business logic

### 5. **Utils Layer** (`utils.py`)
- Helper functions for common operations
- ObjectId ↔ String conversion for JSON
- Timestamp generation

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- MongoDB running on `localhost:27017`

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload
```

Server will start at: **http://localhost:8000**

## 📚 API Documentation

Once running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🔄 API Endpoints

### Medicines

```
GET  /medicines              → List all medicines (sorted by priority)
POST /medicines/add-medicine → Add new medicine
GET  /medicines/{id}         → Get specific medicine
```

### Orders

```
GET  /orders                 → List all orders (emergency first)
POST /orders/{medicine_id}   → Create order (auto-detect emergency)
GET  /orders/{id}            → Get specific order
PUT  /orders/{id}/status     → Update order status
```

## 💡 Business Logic Rules

### Medicine Endpoints
- **GET /medicines**: Returns all medicines sorted by priority (1 = emergency, shown first)
- **POST /add-medicine**: Stores medicine with priority level
- Supports multiple pharmacies

### Order Endpoints
- **POST /order/{medicine_id}**: Creates order with smart logic:
  - If medicine priority == 1 → isEmergency = True
  - Status always set to "Confirmed"
  - Stores medicine reference
  
- **GET /orders**: Returns orders sorted by emergency (emergency=true appears first)

## 📊 Database Collections

### medicines
```json
{
  "_id": "ObjectId",
  "name": "Aspirin",
  "stock": 100,
  "priority": 2,
  "pharmacyName": "Main Pharmacy"
}
```

### orders
```json
{
  "_id": "ObjectId",
  "medicineName": "Aspirin",
  "isEmergency": false,
  "status": "Confirmed",
  "timestamp": "2024-01-20T10:30:00",
  "medicineId": "ObjectId_as_string"
}
```

## 🎓 Key Design Patterns

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Service Layer Pattern**: Business logic separated from HTTP routing
3. **Repository Pattern**: Services abstract database operations
4. **Dependency Injection**: Clean imports without circular dependencies
5. **Error Handling**: Proper HTTP status codes and messages
6. **Type Safety**: Pydantic models for validation

## 💻 Example Usage

### Add a Medicine
```bash
curl -X POST "http://localhost:8000/medicines/add-medicine" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Epinephrine",
    "stock": 50,
    "priority": 1,
    "pharmacyName": "Emergency Pharmacy"
  }'
```

### Create an Order
```bash
curl -X POST "http://localhost:8000/orders/123abc" \
  -H "Content-Type: application/json" \
  -d '{"medicineName": "Epinephrine"}'
```

Automatically detects it's priority 1 and sets `isEmergency: true`! ✨

## 🔧 Extending the System

The modular structure makes it easy to add:
- New endpoints: Add methods to routes/
- New services: Create new service classes
- Database operations: Query in services, stay out of routes
- Validation rules: Add to Pydantic models

## 📝 Notes for Hackathon Demo

✅ Clean, readable code with clear comments
✅ Proper separation of concerns
✅ Follows FastAPI best practices
✅ MongoDB integration ready to go
✅ Priority system implemented correctly
✅ Auto-generated API docs for easy testing
