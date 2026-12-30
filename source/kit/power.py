"""Is the laptop running at full speed? (Optimization thread, 30 Dec). POWER in gpu/queue.txt writes finished/_power.txt: on the mains or the battery, the power
plan, how busy and how fast the processor is at rest, with one job and with 32, and how one job slows down when others run next to it. About 40 seconds."""
import os, subprocess, sys, time
OUT = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), '_power.txt'); f = open(OUT, 'w', encoding='utf-8')
def say(*a): l = ' '.join(map(str, a)); print('power:', l, flush=True); f.write(l + '\n'); f.flush()
def ps(c):
    r = subprocess.run(['powershell', '-NoProfile', '-Command', c], capture_output=True, text=True, errors='replace'); return ' '.join((r.stdout or r.stderr).split())[:600]
say('processor:', ps("(Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors,MaxClockSpeed | Format-List | Out-String)"))
say('battery (2 = on the mains, 1 = on battery):', ps("(Get-CimInstance Win32_Battery | Select-Object BatteryStatus,EstimatedChargeRemaining | Format-List | Out-String)"))
say('plan:', ps('powercfg /getactivescheme')); say('mode:', ps("(Get-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Power\\User\\PowerSchemes').ActiveOverlayAcPowerScheme"))
say('graphics card:', subprocess.run(['nvidia-smi', '--query-gpu=power.limit,enforced.power.limit,power.max_limit,clocks_throttle_reasons.active,temperature.gpu', '--format=csv'], capture_output=True, text=True).stdout.replace('\n', ' '))
CNT = "$c = Get-Counter '\\Processor Information(_Total)\\% Processor Performance','\\Processor Information(_Total)\\% Processor Utility' -SampleInterval 2 -MaxSamples 1; ($c.CounterSamples | ForEach-Object { [math]::Round($_.CookedValue) }) -join ' '"
LOOP = 'import time\nt=time.time();n=0\nwhile time.time()-t<6:\n for i in range(100000): n+=i*i%7\n if 0: break\n print(end="")\n globals().__setitem__("k",globals().get("k",0)+1)\nprint(k)'
say('at rest: speed % of base, busy %:', ps(CNT))
for n in (1, 4, 8, 16, 32):
    P = [subprocess.Popen([sys.executable, '-c', LOOP], stdout=subprocess.PIPE, text=True) for _ in range(n)]; time.sleep(1); c = ps(CNT); r = sorted(int(p.communicate()[0]) for p in P); say(f'{n} jobs: speed %, busy %: {c}; work done by each, slowest to fastest: {r[0]} {r[len(r) // 2]} {r[-1]}')
say('done')
