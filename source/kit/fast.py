"""Windows 11 runs programs that aren't the window in front at a power-saving speed. For the factory that halved everything (bench, 31 Dec: 93 pictures a second against 165).
import fast: this program and every program it starts ask for full speed. Priority is left alone, so the laptop stays usable. Does nothing elsewhere, or with FULL=0"""
import os, subprocess
if os.name == 'nt' and os.environ.get('FULL') != '0':
    import ctypes
    from ctypes import wintypes as w
    K = ctypes.WinDLL('kernel32'); K.SetProcessInformation.argtypes = [w.HANDLE, ctypes.c_int, ctypes.c_void_p, w.DWORD]; K.GetCurrentProcess.restype = w.HANDLE
    S = (w.DWORD * 3)(1, 5, 0)   # version, which switches (speed, timer), both off
    def full(h):
        try: return bool(K.SetProcessInformation(h, 4, S, 12))
        except Exception: return False
    if not getattr(subprocess, '_full', False):
        subprocess._full = True; full(K.GetCurrentProcess()); old = subprocess.Popen.__init__
        def init(self, *a, **k): old(self, *a, **k); full(int(self._handle))
        subprocess.Popen.__init__ = init
