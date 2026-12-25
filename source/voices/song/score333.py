"""The twelve days, words by us, tune from 1909 (public domain). Everything in beats and semitones above the key note; make333.py turns it into sound."""
O='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()
SG=['jack','liz','sam','priya','frwoman','grandpa','funny','scot','cock','mafia','german','pro']   # who sings which day
OCT=dict(jack=48,liz=60,sam=60,priya=60,frwoman=60,grandpa=48,funny=60,scot=60,cock=48,mafia=48,german=48,pro=60)
INTRO_OCT=dict(jack=48,liz=60,sam=48,priya=60,frwoman=60,grandpa=48,funny=48,scot=48,cock=48,mafia=48,german=48,pro=48)
ORD={1:['F ER S T'],2:['S EH K','AH N D'],3:['TH ER D'],4:['F AO R TH'],5:['F IH F TH'],6:['S IH K S TH'],7:['S EH V','AH N TH'],8:['EY T TH'],9:['N AY N TH'],10:['T EH N TH'],11:['IH','L EH V','AH N TH'],12:['T W EH L F TH']}
T3=1/3
FIRM={1:('J.P. Morgan',[('JH EY',0,3.33,T3),('P IY',0,3.67,T3),('M AO R',2,4,.5),('G AH N',4,4.5,.5)]),2:('Goldman Sachs just',[('G OW L D',0,3.33,T3),('M AH N',0,3.67,T3),('S AE K S',2,4,.5),('JH AH S T',4,4.5,.5)]),3:('McKinsey',[('M AH K',0,3.5,.5),('K IH N',2,4,.5),('Z IY',4,4.5,.5)]),
 4:('Deloitte just',[('D AH',0,3.5,.5),('L OY T',2,4,.5),('JH AH S T',4,4.5,.5)]),5:('then Barclays',[('DH EH N',0,3.5,.5),('B AA R',2,4,.5),('K L IY Z',4,4.5,.5)]),6:('Jane Street just',[('JH EY N',0,3.5,.5),('S T R IY T',2,4,.5),('JH AH S T',4,4.5,.5)]),
 7:('Citadel just',[('S IH T',0,3.33,T3),('AH',0,3.67,T3),('D EH L',2,4,.5),('JH AH S T',4,4.5,.5)]),8:('Optiver just',[('AA P',0,3.33,T3),('T IH',0,3.67,T3),('V ER',2,4,.5),('JH AH S T',4,4.5,.5)]),9:('Morgan Stanley',[('M AO R',0,3.33,T3),('G AH N',0,3.67,T3),('S T AE N',2,4,.5),('L IY',4,4.5,.5)]),
 10:('UBS just',[('Y UW',0,3.33,T3),('B IY',0,3.67,T3),('EH S',2,4,.5),('JH AH S T',4,4.5,.5)]),11:('BlackRock just',[('B L AE K',0,3.5,.5),('R AA K',2,4,.5),('JH AH S T',4,4.5,.5)]),12:('everyone just',[('EH V',0,3.33,T3),('R IY',0,3.67,T3),('W AH N',2,4,.5),('JH AH S T',4,4.5,.5)])}
# firm words to show, and how many syllables each word has
FW={1:[('J.P.',2),('*Morgan*',2)],2:[('*Goldman',2),('Sachs*',1),('just',1)],3:[('*McKinsey*',3)],4:[('*Deloitte*',2),('just',1)],5:[('then',1),('*Barclays*',2)],6:[('*Jane',1),('Street*',1),('just',1)],7:[('*Citadel*',3),('just',1)],8:[('*Optiver*',3),('just',1)],9:[('*Morgan',2),('Stanley*',2)],10:[('*UBS*',3),('just',1)],11:[('*BlackRock*',2),('just',1)],12:[('*everyone*',3),('just',1)]}
def intro(n):
    """returns syllables [(phones,[(beat,dur,semi)..])], words [(text,n syllables)]. beat 0 is the strong beat after the pick-up"""
    S=[('AA N',[(-1,.5,-5)])]; the='DH IY' if n in (8,11) else 'DH AH'; o=ORD[n]
    if n==11: S+=[(the,[(-.5,.25,-5)]),(o[0],[(-.25,.25,-5)]),(o[1],[(0,.5,-5)]),(o[2],[(.5,.5,0)])]
    else: S+=[(the,[(-.5,.5,-5)])]+([(o[0],[(0,1,-5)])] if len(o)==1 else [(o[0],[(0,.5,-5)]),(o[1],[(.5,.5,0)])])
    f=FIRM[n][1]; S+=[('D EY',[(1,.5,0)]),('AH V',[(1.5,.5,0)]),('K R IH S',[(2,1,0)]),('M AH S',[(3,f[0][2]-3,-1)])]
    S+=[(p,[(b,d,s)]) for p,s,b,d in f]+[('S EH N T',[(5,.5,5)]),('T UW',[(5.5,.5,2)]),('M IY',[(6,1.4 if n==1 else 1.9,4)])]
    W=[('On',1),('the',1),(f'*{O[n-1]}*',len(o)),('day',1),('of',1),('Christmas,',2)]+FW[n]+[('sent',1),('to',1),('me',1)]; assert sum(k for _,k in W)==len(S),n; return S,W
G={ # low: verses 2 to 4 and everything above five. high: after five
 1:(['AE N D','AH N','IY','M EY L','F R AH M','N OW','R IY','P L AY'],[('And',1),('an',1),('email',2),('from',1),('*no',1),('reply.*',2)]),
 2:(['T UW','HH AY','ER','V Y UW Z'],[('Two',1),('*HireVues!*',3)]),3:(['TH R IY','B R OW','K AH N','L IH NG K S'],[('Three',1),('*broken*',2),('links!',1)]),4:(['F AO R','K AH','V ER','L EH T','ER Z'],[('Four',1),('*cover*',2),('letters!',2)]),
 5:(['F AY V','S UW','P ER','D EY Z'],[('*Five!*',1),('*Super-*',2),('*days!*',1)]),6:(['S IH K S','W IY K S','AH','W EY T','IH NG'],[('Six',1),('*weeks*',1),('a-waiting!',3)]),7:(['S EH V','AH N','Z UW M Z','AH','F R IY Z','IH NG'],[('Seven',2),('*Zooms*',1),('a-freezing!',3)]),
 8:(['EY T','M IH','N AH T S','T IH K','IH NG'],[('Eight',1),('*minutes*',2),('ticking!',2)]),9:(['N AY N','AW ER Z','AH V','W ER K','D EY'],[('Nine',1),('hours',1),('of',1),('*Workday!*',2)]),10:(['T EH N','P AE S','W ER D Z','F EY L','IH NG'],[('Ten',1),('*passwords*',2),('failing!',2)]),
 11:(['IH','L EH V','AH N','T AE B Z','AO L','K R AE SH','IH NG'],[('Eleven',3),('*tabs*',1),('all',1),('crashing!',2)]),12:(['T W EH L V','F R EH N D Z','AA N','L IH NG K','T IH N'],[('Twelve',1),('friends',1),('on',1),('*LinkedIn!*',2)])}
def gift(k,n):
    """notes for gift k in verse n, and how many beats it takes"""
    if k==1: return [[(-1,.5,4)],[(-.5,.5,5)],[(0,1,7)],[(1,.5,9),(1.5,.5,5)],[(2,.5,4)],[(2.5,.5,0)],[(3,1,2)],[(4,2.7,0)]],8
    if n<5:
        if k==4: return [[(0,1,7)],[(1,.5,2)],[(1.5,.5,4)],[(2,.5,5)],[(2.5,.5,2)]],3
        if k==3: return [[(0,1,7)],[(1,.5,2)],[(1.5,.5,2)],[(2,.95,4)]],3
        if k==2: return [[(0,1,7)],[(1,.5,2)],[(1.5,.5,4)],[(2,.95,5)]],4   # the last beat is "and an"
    if k==5: return [[(0,2,7)],[(2,1,9)],[(3,1,6)],[(4,3.4,7)]],8
    if k==4: return [[(0,.5,7)],[(.5,.5,5)],[(1,.5,4)],[(1.5,.5,2)],[(2,.95,0)]],3
    if k==3: return [[(0,1,5)],[(1,.5,-3)],[(1.5,.5,-3)],[(2,.95,0)]],3
    if k==2: return [[(0,.5,2),(.5,.5,0)],[(1,.5,-1)],[(1.5,.5,-3)],[(2,.95,-5)]],4
    if k==7: return [[(0,.5,7)],[(.5,.5,7)],[(1,.5,2)],[(1.5,.5,4)],[(2,.5,5)],[(2.5,.45,2)]],3
    if k==11: return [[(0,T3,7)],[(T3,T3,7)],[(2*T3,T3,7)],[(1,.5,2)],[(1.5,.5,4)],[(2,.5,5)],[(2.5,.45,2)]],3
    return [[(0,1,7)],[(1,.5,2)],[(1.5,.5,4)],[(2,.5,5)],[(2.5,.45,2)]],3
BPM=[152,156,160,164,164,171,176,182,188,194,202,190]; KEY=[0,0,0,0,0,1,1,1,2,2,2,3]
