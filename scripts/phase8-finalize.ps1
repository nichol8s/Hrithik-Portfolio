$ErrorActionPreference = 'Stop'
$phase8Root = Join-Path $PSScriptRoot '../docs/phase8'
$phase8Rows = Get-Content -LiteralPath (Join-Path $phase8Root 'camera-transforms.json') -Raw | ConvertFrom-Json
$phase8Decoder = Join-Path $env:LOCALAPPDATA 'ms-playwright/ffmpeg-1013/ffmpeg-win64.exe'
$phase8Review = Join-Path $phase8Root 'motion-review'
New-Item -ItemType Directory -Force -Path $phase8Review | Out-Null
$phase8Labels = @('intro-900','intro-2900','hero','focus-close','optical-reveal','about','deconstruct-open','process','capture','contact','reverse-deconstruct-open','reverse-focus-close')
foreach ($phase8Width in @(1440,390)) {
 $phase8Source = Join-Path $phase8Root "recordings/$phase8Width-fresh-refresh-scroll-reverse.webm"
 $phase8Intro = $phase8Rows | Where-Object { $_.width -eq $phase8Width -and $_.label -eq 'fresh-intro-end' } | Select-Object -First 1
 & $phase8Decoder -loglevel error -y -i $phase8Source -t ($phase8Intro.timeSec.ToString([cultureinfo]::InvariantCulture)) -c copy (Join-Path $phase8Root "recordings/$phase8Width-intro.webm")
 foreach ($phase8Label in $phase8Labels) {
  $phase8Sample = $phase8Rows | Where-Object { $_.width -eq $phase8Width -and $_.label -eq $phase8Label } | Select-Object -First 1
  $phase8Time = [math]::Max(0,$phase8Sample.timeSec - 0.04)
  & $phase8Decoder -loglevel error -y -ss ($phase8Time.ToString([cultureinfo]::InvariantCulture)) -i $phase8Source -frames:v 1 -vf scale=480:-1 (Join-Path $phase8Review "$phase8Width-$phase8Label.png")
 }
}
Write-Output 'RECORDING_FRAMES_EXTRACTED'
