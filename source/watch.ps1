# The laptop's render loop. Paste this one line into PowerShell to start it:
#   cd C:\Users\sleun\reel-factory; git stash -q; git pull -q --ff-only; powershell -ExecutionPolicy Bypass -File source\watch.ps1
# It pulls the branch every 20 seconds and draws whatever is new in queue.txt, 16 pieces at a time (make.py picks the number).
# QQ35 = draw it. QQ35#2, QQ35#3 = draw it again. END = stop once everything is drawn. Ctrl+C stops it at any time.
# What is already drawn is remembered in build/tmp/done.txt, so starting it again carries on where it stopped.
param([string]$Python = '.venv\Scripts\python.exe', [int]$Every = 20, [int]$Group = 20, [int]$IdleHours = 12)
Set-Location $PSScriptRoot
$doneFile = 'build/tmp/done.txt'; $log = 'finished/_log.txt'
New-Item -ItemType Directory -Force 'build/tmp', 'finished' | Out-Null
function Say($m, $c = 'Gray') { $l = (Get-Date -Format 'HH:mm:ss') + '  ' + $m; Write-Host $l -ForegroundColor $c; Add-Content -Path $log -Value $l -Encoding UTF8 }
if ($env:OS -eq 'Windows_NT') {   # the laptop doesn't go to sleep while this window is open
    try { Add-Type -Namespace Reels -Name Power -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'; [void][Reels.Power]::SetThreadExecutionState([uint32]2147483649) } catch { }
}
if (-not (Test-Path $Python)) { Say "Can't find $Python in $PSScriptRoot" 'Red'; return }
Say 'Watching queue.txt. Leave this window open.' 'Cyan'
$idle = Get-Date; $quiet = $false
while ($true) {
    git checkout -q -- build                       # make.py writes its own word timings in here. GitHub's copy wins
    git pull -q --ff-only
    if ($LASTEXITCODE -ne 0) { git stash -q; git pull -q --ff-only }   # something else was changed by hand: put it aside (git stash pop brings it back)
    if ($LASTEXITCODE -ne 0) { Say "Couldn't reach GitHub. Trying again in $Every seconds." 'Yellow'; Start-Sleep $Every; continue }
    $done = @(); if (Test-Path $doneFile) { $done = @(Get-Content $doneFile) }
    $want = @(); if (Test-Path 'queue.txt') { $want = @(Get-Content 'queue.txt' | ForEach-Object { $_ -split '[\s,]+' } | Where-Object { $_ -match '^[A-Za-z0-9]+(#\d+)?$' }) }
    $new = @($want | Where-Object { $_ -ne 'END' -and $done -notcontains $_ } | Select-Object -Unique)
    if ($new.Count -gt 0) {
        $now = @($new | Select-Object -First $Group); $ids = @($now | ForEach-Object { ($_ -split '#')[0] } | Select-Object -Unique)
        Say "Drawing $($ids.Count) of $($new.Count): $($ids -join ', ')" 'Green'; $t = Get-Date
        & $Python core/make.py ($ids -join ',') --force 2>&1 | ForEach-Object { $l = "$_"; Write-Host $l; Add-Content -Path $log -Value $l -Encoding UTF8 }
        $code = $LASTEXITCODE; Add-Content -Path $doneFile -Value $now
        $m = [math]::Round(((Get-Date) - $t).TotalMinutes, 1)
        if ($code -eq 0) { Say "Done in $m minutes." 'Green' } else { Say "Finished in $m minutes, but something above was not made." 'Yellow' }
        $idle = Get-Date; $quiet = $false; continue
    }
    if ($want -contains 'END') { Say 'Everything is drawn and the queue says END, so this has stopped.' 'Cyan'; break }
    if (((Get-Date) - $idle).TotalHours -ge $IdleHours) { Say "Nothing new for $IdleHours hours, so this has stopped." 'Cyan'; break }
    if (-not $quiet) { Say 'Nothing to draw right now. Waiting for the next reels.'; $quiet = $true }
    Start-Sleep $Every
}
