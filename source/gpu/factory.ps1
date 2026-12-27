# The GPU factory: draws check sheets and finished reels on the graphics card. Paste this one line into PowerShell to start it:
#   cd C:\Users\sleun; if (!(Test-Path gpu-factory)) { git clone -q reel-factory gpu-factory; git -C gpu-factory remote set-url origin https://github.com/ZLEUNGNC/Reel-store }; cd gpu-factory; git pull -q; powershell -ExecutionPolicy Bypass -File source\gpu\factory.ps1
# It has its own folder (gpu-factory), so the other render loop can run at the same time. Finished videos go in reel-factory\source\finished, like the others.
param([string]$Python = 'C:\Users\sleun\reel-factory\source\.venv\Scripts\python.exe', [string]$Out = 'C:\Users\sleun\reel-factory\source\finished')
Set-Location (Split-Path $PSScriptRoot)
if ($env:OS -eq 'Windows_NT') {   # the laptop doesn't go to sleep while this window is open
    try { Add-Type -Namespace Reels -Name Power2 -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'; [void][Reels.Power2]::SetThreadExecutionState([uint32]"0x80000001") } catch { }
}
if (-not (Test-Path $Python)) { Write-Host "Can't find $Python" -ForegroundColor Red; return }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Write-Host "Can't find ffmpeg" -ForegroundColor Red; return }
$env:OUTDIR = $Out; New-Item -ItemType Directory -Force "$Out/_look", 'build/tmp' | Out-Null
$note = "$Out/_gpu_card.txt"
function Note($m, $c = 'Gray') { Write-Host $m -ForegroundColor $c; Add-Content -Path $note -Value $m -Encoding UTF8 }
Set-Content -Path $note -Value (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') -Encoding UTF8
if (-not (Test-Path 'node_modules/webgpu') -or -not (Test-Path 'node_modules/three')) { Write-Host 'First time only: getting the parts it needs (about a minute)...' -ForegroundColor Cyan; npm install --no-audit --no-fund 2>&1 | Out-Null }
if (-not (Test-Path 'node_modules/webgpu')) { Note 'npm could not get the parts it needs. Tell Claude.' 'Red'; return }
try { Note ('nvidia-smi: ' + (nvidia-smi --query-gpu=name,driver_version,memory.total,memory.used,utilization.gpu --format=csv,noheader)) } catch { Note 'nvidia-smi was not found' 'Yellow' }
$card = (node gpu/draw.mjs card 2>&1 | Out-String).Trim(); Note "Drawing with: $card" 'Cyan'
if (-not (Test-Path 'build/tmp/gpu_ok.txt') -or (Get-Content 'build/tmp/gpu_ok.txt' -ErrorAction SilentlyContinue) -ne $card) {
    Write-Host 'First time only: drawing the same pictures the old way and the new way, to be sure they match...' -ForegroundColor Cyan
    $same = node gpu/draw.mjs same QQ65,QQ40,QQ248,QQ191,QQ231 2 2>&1 | ForEach-Object { "$_" }; $same | ForEach-Object { Note "  $_" }
    $w = 999; try { $w = ($same | Select-Object -Last 1 | ConvertFrom-Json).worst } catch { }
    if ($w -gt 1.5) { Note "They don't match ($w). It has stopped so nothing wrong gets drawn. Tell Claude." 'Red'; return }
    Note "They match (worst difference $w out of 255)." 'Green'; Set-Content -Path 'build/tmp/gpu_ok.txt' -Value $card -Encoding UTF8
}
& $Python gpu/factory.py
