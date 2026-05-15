from fastapi import FastAPI

app = FastAPI(
    title="Advanced Physical Security Platform API",
    description="Backend API for managing the physical security platform, processing AI models, and handling data.",
    version="0.1.0",
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Welcome to the Advanced Physical Security Platform Backend API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
