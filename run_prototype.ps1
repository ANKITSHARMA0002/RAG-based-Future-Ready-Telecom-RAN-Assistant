# Launch RAN-Assist Backend
Write-Host "Starting FastAPI Backend on port 8000..." -ForegroundColor Green
Start-Process -NoNewWindow -FilePath "python" -ArgumentList "-m uvicorn main:app --host 127.0.0.1 --port 8000" -WorkingDirectory ".\backend"

# Wait a moment for backend to initialize
Start-Sleep -Seconds 3

# Launch Next.js Frontend
Write-Host "Starting Next.js Frontend on port 3000..." -ForegroundColor Green
Start-Process -FilePath "npm" -ArgumentList "run dev" -WorkingDirectory ".\frontend"

Write-Host "Both servers are starting. Frontend should open at http://localhost:3000 soon." -ForegroundColor Cyan
