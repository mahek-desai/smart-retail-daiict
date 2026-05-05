$ErrorActionPreference = "Stop"

$baseDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$indexPath = Join-Path $baseDir "planogram_samples_index.json"
$apiUrl = "http://localhost:8000/api/v1/planogram"

if (-not (Test-Path $indexPath)) {
  Write-Error "Index file not found: $indexPath"
}

$index = Get-Content $indexPath -Raw | ConvertFrom-Json

foreach ($sample in $index.samples) {
  $filePath = Join-Path $baseDir $sample.file
  if (-not (Test-Path $filePath)) {
    Write-Warning "Skipping missing file: $filePath"
    continue
  }

  $body = Get-Content $filePath -Raw
  try {
    $res = Invoke-RestMethod -Uri $apiUrl -Method Post -ContentType "application/json" -Body $body -TimeoutSec 20
    Write-Host "Uploaded $($sample.file): $($res.status)"
  }
  catch {
    Write-Warning "Failed uploading $($sample.file): $($_.Exception.Message)"
  }
}
