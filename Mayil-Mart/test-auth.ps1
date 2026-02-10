# Test Auth Endpoints Script
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "   MAYIL MART - SIGNUP & LOGIN TESTING" -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "API Base URL: http://127.0.0.1:5000" -ForegroundColor Yellow
Write-Host ""

Start-Sleep -Seconds 2

# TEST 1: SIGNUP
Write-Host "TEST 1: SIGNUP" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host "Endpoint: POST /api/auth/register" -ForegroundColor Gray
Write-Host ""

$signupBody = @{
    name = "Alice Johnson"
    email = "alice.johnson@example.com"
    password = "SecurePassword123!"
} | ConvertTo-Json

Write-Host "Request Body:" -ForegroundColor Gray
$signupBody

try {
    $signupResp = Invoke-WebRequest -Uri 'http://127.0.0.1:5000/api/auth/register' `
        -Method POST `
        -ContentType 'application/json' `
        -Body $signupBody `
        -UseBasicParsing
    
    Write-Host ""
    Write-Host "✅ SUCCESS - Status Code: $($signupResp.StatusCode)" -ForegroundColor Green
    Write-Host ""
    Write-Host "Response:" -ForegroundColor Gray
    ($signupResp.Content | ConvertFrom-Json) | ConvertTo-Json -Depth 10
    
    # Extract token for login test
    $signupData = $signupResp.Content | ConvertFrom-Json
    $userId = $signupData.user._id
    $userEmail = $signupData.user.email
    
} catch {
    Write-Host "❌ ERROR - Status Code: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host ""

# TEST 2: LOGIN
Write-Host "TEST 2: LOGIN" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────────────────" -ForegroundColor Gray
Write-Host "Endpoint: POST /api/auth/login" -ForegroundColor Gray
Write-Host ""

$loginBody = @{
    email = "alice.johnson@example.com"
    password = "SecurePassword123!"
} | ConvertTo-Json

Write-Host "Request Body:" -ForegroundColor Gray
$loginBody

try {
    $loginResp = Invoke-WebRequest -Uri 'http://127.0.0.1:5000/api/auth/login' `
        -Method POST `
        -ContentType 'application/json' `
        -Body $loginBody `
        -UseBasicParsing
    
    Write-Host ""
    Write-Host "✅ SUCCESS - Status Code: $($loginResp.StatusCode)" -ForegroundColor Green
    Write-Host ""
    Write-Host "Response:" -ForegroundColor Gray
    ($loginResp.Content | ConvertFrom-Json) | ConvertTo-Json -Depth 10
    
} catch {
    Write-Host "❌ ERROR - Status Code: $($_.Exception.Response.StatusCode)" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "   ✅ ALL TESTS COMPLETED" -ForegroundColor Green
Write-Host "=====================================================" -ForegroundColor Cyan
