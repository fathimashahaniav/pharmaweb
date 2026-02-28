# ==============================
# Database Layer
# Handles MongoDB connection
# ==============================

import os
import re
from urllib.parse import quote_plus
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, OperationFailure

# MongoDB Configuration
# Provide a full connection string via the `MONGODB_URI` environment variable.
# Example (Atlas SRV):
# mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/?retryWrites=true&w=majority
MONGODB_URL = os.getenv(
    "MONGODB_URI",
    "mongodb+srv://pharmacyUser:Shani@cluster0.wa7t9uo.mongodb.net/?appName=Cluster0",
)

DATABASE_NAME = os.getenv("MONGODB_DATABASE", "pharmacyApp")


def _create_client(uri: str):
    return MongoClient(uri, serverSelectionTimeoutMS=5000)


def _uri_has_credentials(uri: str) -> bool:
    # Matches: scheme://username:password@...
    m = re.match(r"^mongodb(?:\+srv)?://([^:/@]+):([^@]+)@", uri)
    return bool(m)


def _detect_placeholder(uri: str) -> str:
    if not uri or "REPLACE" in uri or "<password>" in uri or "<" in uri:
        return "contains placeholder tokens"
    if not _uri_has_credentials(uri):
        return "missing credentials (username:password) in the URI"
    return "ok"


# Validate URI early and give helpful errors
_check = _detect_placeholder(MONGODB_URL)
if _check != "ok":
    msg = (
        "Invalid MONGODB_URI: it "
        + _check
        + ".\nSet environment variable MONGODB_URI to a full connection string, for example:\n"
        + "mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/?retryWrites=true&w=majority\n"
        + "Be sure to URL-encode any special characters in the password (e.g. @ -> %40)."
    )
    raise RuntimeError(msg)


try:
    client = _create_client(MONGODB_URL)

    # Force connection check (will raise on network/auth problems)
    client.admin.command("ping")

    # Access database by name
    database = client[DATABASE_NAME]

    print(f"✓ Connected to MongoDB: {DATABASE_NAME}")

except OperationFailure as e:
    # Authentication-specific failure from pymongo
    print("✗ MongoDB authentication failed:")
    print("  - Verify the username/password in your MONGODB_URI environment variable.")
    print("  - Ensure the Atlas user has correct roles and the IP/network is whitelisted.")
    print("  - If using SRV, include credentials in the URI and URL-encode special characters.")
    raise

except ConnectionFailure as e:
    print("✗ MongoDB connection failed:", e)
    print("  - Check network connectivity and Atlas cluster availability.")
    raise


# Collection References
medicines_collection = database["medicines"]
orders_collection = database["orders"]