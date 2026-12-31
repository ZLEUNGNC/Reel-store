# The variations window: makes the 7 variations of finished primes. Paste this line into a second PowerShell window (the first one runs factory.ps1 for the primes):
#   cd C:\Users\sleun\gpu-factory; powershell -ExecutionPolicy Bypass -File source\gpu\variations.ps1
# What it does and when it waits: kit/window.py
param([string]$Python = 'C:\Users\sleun\reel-factory\source\.venv\Scripts\python.exe', [string]$Out = 'C:\Users\sleun\reel-factory\source\finished')
Set-Location (Split-Path $PSScriptRoot)
if ($env:OS -eq 'Windows_NT') {   # the laptop doesn't go to sleep while this window is open
    try { Add-Type -Namespace Reels -Name Power3 -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'; [void][Reels.Power3]::SetThreadExecutionState([uint32]"0x80000001") } catch { }
}
if (-not (Test-Path $Python)) { Write-Host "Can't find $Python" -ForegroundColor Red; return }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Write-Host "Can't find ffmpeg" -ForegroundColor Red; return }
if (-not (Test-Path 'node_modules/webgpu') -or -not (Test-Path 'build/tmp/gpu_ok.txt')) { Write-Host 'Open the primes window first: it sets things up.' -ForegroundColor Red; return }
$env:OUTDIR = $Out; $env:GPU = '1'
do { & $Python kit/window.py "$Out/gpu" } while ($LASTEXITCODE -eq 3)
