# Load .env file into environment variables and run the Spring Boot app
$envFile = Join-Path $PSScriptRoot '.env'
if (Test-Path $envFile) {
  Get-Content $envFile | ForEach-Object {
    $line = $_.Trim()
    if ($line.Length -eq 0 -or $line -like '#*') { return }
    $parts = $line -split '=', 2
    if ($parts.Count -eq 2) {
      $name = $parts[0].Trim()
      $value = $parts[1].Trim().Trim('"')
      Write-Output "Setting env: $name"
      ${env:$name} = $value
    }
  }
} else {
  Write-Output ".env file not found at $envFile"
}

Write-Output 'Starting application with environment variables...'
mvn spring-boot:run
