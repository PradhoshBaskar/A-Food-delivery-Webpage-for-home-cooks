# set-env.ps1 - set environment variables for the java-backend in the current PowerShell session
# Run this script in PowerShell before starting the app:
#   .\set-env.ps1
#   mvn -f .\java-backend\pom.xml spring-boot:run

# Database connection (update values to match your local MySQL)
$env:DB_URL = "jdbc:mysql://localhost:3306/frommykitchen?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true"
$env:DB_USER = "Pradhosh"
$env:DB_PASSWORD = "root1"

# Ensure the driver matches your DB (MySQL default):
$env:DB_DRIVER = "com.mysql.cj.jdbc.Driver"

# Optional pool tuning
$env:DB_MAX_POOL_SIZE = "10"
$env:DB_CONN_TIMEOUT_MS = "30000"

Write-Host "Environment variables set for current session. DB_URL=$env:DB_URL"
