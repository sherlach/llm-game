# Backend Dockerfile
FROM python:3.12-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy app
COPY . .

# Expose Flask on port 8080 (Fly.io default)
ENV PORT=8080
#CMD ["gunicorn", "-b", "0.0.0.0:8080", "main:app"]
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]

