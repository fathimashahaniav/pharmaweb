# Main Application Entry Point
# FastAPI app configuration and router registration
# This is the root file that starts the backend server

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import medicine_routes, order_routes

# Create FastAPI application instance
app = FastAPI(
    title="Smart Pharmacy Priority System API",
    description="Backend API for managing medicines and orders with priority system",
    version="1.0.0"
)

# CORS Configuration - Allow requests from any origin for demonstration
# In production, specify allowed origins
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== ROUTER REGISTRATION ====================
# Include medicine routes at /medicines prefix
app.include_router(medicine_routes.router)
# Include order routes at /orders prefix
app.include_router(order_routes.router)

# ==================== HEALTH CHECK ====================
@app.get("/", tags=["health"])
async def root():
    """
    GET /
    Health check endpoint to verify API is running.
    """
    return {
        "message": "Smart Pharmacy Priority System API",
        "status": "running",
        "endpoints": {
            "medicines": "/medicines",
            "orders": "/orders",
            "docs": "/docs",
            "redoc": "/redoc"
        }
    }

@app.get("/health", tags=["health"])
async def health_check():
    """
    GET /health
    Returns API health status.
    """
    return {"status": "healthy", "service": "Smart Pharmacy API"}

# ==================== STARTUP & SHUTDOWN ====================
@app.on_event("startup")
async def startup_event():
    """
    Called when server starts.
    Useful for database initialization, logging, etc.
    """
    print("\n" + "="*50)
    print("🚀 Smart Pharmacy Priority System Started")
    print("📍 MongoDB: mongodb://localhost:27017/pharmacyApp")
    print("📚 API Docs: http://localhost:8000/docs")
    print("="*50 + "\n")

@app.on_event("shutdown")
async def shutdown_event():
    """
    Called when server shuts down.
    Useful for cleanup operations.
    """
    print("\n🛑 Smart Pharmacy Priority System Stopped\n")

if __name__ == "__main__":
    # Run with: uvicorn main:app --reload
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
