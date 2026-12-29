$root = Split-Path -Parent $PSScriptRoot
$targets = @(
  (Join-Path $root "public\media\portrait"),
  (Join-Path $root "public\media\brands"),
  (Join-Path $root "public\media\projects"),
  (Join-Path $root "public\media\published"),
  (Join-Path $root "public\media\showreel")
)

foreach ($dir in $targets) {
  if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
  }
  Start-Process explorer.exe $dir
}
Write-Host "Opened client media folders under: $(Join-Path $root 'public\media')"
