import os

worker_class = "uvicorn_worker.UvicornWorker"
bind = f"0.0.0.0:{os.getenv('PORT', '8000')}"
timeout = 120
graceful_timeout = 30
keepalive = 5
