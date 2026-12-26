"""Shared by the check files: python3 reels/checks/run.py works out every answer again."""
ok = []
def check(i, what, got, want, tol=0):
    good = abs(got - want) <= tol if tol else got == want; ok.append(good); print('ok  ' if good else 'WRONG', i, what, got if len(str(got)) < 70 else '', '' if good else f'(the script says {want})')
