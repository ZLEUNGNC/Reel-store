# Does the graphics card save the videos faster? Paste this one line into PowerShell, with the render loop stopped:
#   cd C:\Users\sleun\reel-factory; git stash -q; git pull -q --ff-only; powershell -ExecutionPolicy Bypass -File source\gpu_test.ps1
# It draws the same two reels a few ways and prints how long each one took and how big the files are. About 5 minutes.
# Nothing in "finished" changes. The test videos go in finished\gpu_test so they can be compared by eye.
param([string]$Python = '.venv\Scripts\python.exe', [string]$Ids = 'QQ227,QQ409')
Set-Location $PSScriptRoot
$out = 'finished/gpu_test'; $tmp = 'build/tmp'
New-Item -ItemType Directory -Force $out, $tmp | Out-Null
Write-Host "`nGraphics card" -ForegroundColor Cyan
try { nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv,noheader } catch { Write-Host 'nvidia-smi was not found, so the Nvidia driver may be missing.' -ForegroundColor Yellow }
if (-not (ffmpeg -hide_banner -encoders 2>$null | Select-String 'h264_nvenc')) { Write-Host 'This ffmpeg cannot use the graphics card (no h264_nvenc). Stop here and tell Claude.' -ForegroundColor Red; return }
# 1. How many videos can the card save at the same time?
Write-Host "`nHow many at once" -ForegroundColor Cyan
$most = 0
foreach ($n in 4, 8, 12, 16) {
    $p = @(1..$n | ForEach-Object { Start-Process ffmpeg -ArgumentList '-v', 'error', '-y', '-re', '-f', 'lavfi', '-i', 'testsrc2=s=1080x1920:r=30:d=4', '-pix_fmt', 'yuv420p', '-c:v', 'h264_nvenc', '-f', 'null', '-' -PassThru -WindowStyle Hidden })
    foreach ($q in $p) { [void]$q.Handle }   # without this the exit code can come back empty
    $p | Wait-Process
    $bad = @($p | Where-Object { $_.ExitCode -ne 0 }).Count
    Write-Host ("  {0,2} at once: {1}" -f $n, $(if ($bad) { "$bad refused" } else { 'fine' }))
    if ($bad) { break } else { $most = $n }
}
if ($most -eq 0) { Write-Host 'The card refused every try. Stop here and tell Claude.' -ForegroundColor Red; return }
# 2. The same reels, drawn from nothing each time
$rows = @()
function Try-It($name, $w, $gpu) {
    Write-Host "`n$name" -ForegroundColor Cyan
    $env:FRESH = '1'; $env:W = "$w"; $env:OUTDIR = "$out/$($name -replace '[^A-Za-z0-9]+', '_')"
    if ($gpu) { $env:VENC = 'nvenc' } else { Remove-Item Env:VENC -ErrorAction SilentlyContinue }
    $t = Get-Date; & $Python core/make.py $Ids --force 2>&1 | ForEach-Object { Write-Host "  $_" }; $code = $LASTEXITCODE; $s = ((Get-Date) - $t).TotalSeconds
    $mb = (Get-ChildItem $env:OUTDIR -Filter *.mp4 -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum / 1MB
    $script:rows += [pscustomobject]@{ Way = $name; Seconds = [math]::Round($s); MB = [math]::Round($mb, 1); Result = $(if ($code -eq 0) { 'ok' } else { 'something failed' }) }
}
Try-It 'CPU 16 pieces (as now)' 16 $false
Try-It 'GPU saves, 8 pieces' 8 $true
if ($most -ge 12) { Try-It 'GPU saves, 12 pieces' 12 $true }
if ($most -ge 16) { Try-It 'GPU saves, 16 pieces' 16 $true }
Remove-Item Env:FRESH, Env:W, Env:OUTDIR, Env:VENC -ErrorAction SilentlyContinue
git checkout -q -- build
Write-Host "`nResults for $Ids" -ForegroundColor Green
foreach ($r in $rows) { Write-Host ('  {0,-26}{1,6} seconds{2,9} MB   {3}' -f $r.Way, $r.Seconds, $r.MB, $r.Result) }
$rows | ConvertTo-Csv -NoTypeInformation | Set-Content "$out/_results.csv" -Encoding UTF8
Write-Host "Send Claude a screenshot of that table. The videos are in source\$($out -replace '/', '\')" -ForegroundColor Green
