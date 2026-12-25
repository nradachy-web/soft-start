// Moves, workouts, and the little animated person. Two poses per move; joints are solved so limbs keep their length.
const M={
ht:{n:'Hip thrust',s:4,r:'8–10 reps',feel:'h',where:'Your glutes',set:'Sit on the floor with your upper back against a bench. Bar or dumbbell across your hips, with a pad under it.',go:'Push through your heels and lift your hips until your body is flat like a table. Pause, then lower.',ok:'Your shins are straight up and down at the top, and your butt is doing the work.',mix:'Arching your back at the top. Keep your chin tucked and ribs down.',swap:'Glute bridge on a mat, dumbbell on your hips.'},
rdl:{n:'Romanian deadlift',s:3,r:'8–10 reps',feel:'h',where:'Glutes and backs of your legs',set:'Stand tall holding dumbbells or a light bar against your thighs.',go:'Push your butt back like you’re closing a car door. Slide the weight down your legs, then stand up.',ok:'You feel a stretch down the back of your legs.',mix:'Squatting it. Your knees only bend a little, your hips do the moving.',swap:'Cable pull-through, or lighter dumbbells.'},
bss:{n:'Bulgarian split squat',s:3,r:'8 each leg',feel:'h',where:'The glute of your front leg',set:'Stand a big step in front of a bench. Put the top of one foot on it behind you.',go:'Drop straight down slowly, then push up through your front heel.',ok:'Your front leg does nearly all of it. Wobbling is normal.',mix:'Standing too close to the bench. Hop your front foot forward a bit.',swap:'Reverse lunges, holding on to something.'},
abd:{n:'Seated hip abduction',s:3,r:'12–15 reps',feel:'h',where:'The sides of your glutes',set:'Sit in the machine with the pads on the outside of your knees. Pin on a light plate.',go:'Push your knees apart, hold for a second, then come back slowly.',ok:'The weight never slams down.',mix:'Going too heavy and bouncing. Lighter and slower works better.',swap:'Band around your knees, sitting on a bench.'},
db:{n:'Dead bug',s:3,r:'8 each side',feel:'c',where:'Deep in your stomach',set:'Lie on a mat. Arms up to the ceiling, knees up over your hips.',go:'Lower one arm and the opposite leg slowly. Come back, then switch.',ok:'Your low back stays pressed into the mat.',mix:'Your back popping up. Don’t lower your leg as far.',swap:'Heel taps: same start, just tap one heel down.'},
lat:{n:'Lat pulldown',s:3,r:'8–12 reps',feel:'s',where:'The sides of your back',set:'Sit with your thighs snug under the pads. Hold the bar a bit wider than your shoulders.',go:'Pull the bar to your upper chest, elbows down toward your ribs. Let it up slowly.',ok:'You feel it in your back more than your arms.',mix:'Leaning way back to yank it. Go one plate lighter.',swap:'Seated row, or a band looped up high.'},
row:{n:'Seated cable row',s:3,r:'8–12 reps',feel:'s',where:'Between your shoulder blades',set:'Sit tall, feet on the plates, knees a little bent.',go:'Pull the handle to your belly button and squeeze your shoulder blades. Reach back out slowly.',ok:'Your body stays still and only your arms travel.',mix:'Shrugging. Keep your shoulders away from your ears.',swap:'One-arm dumbbell row on a bench.'},
sp:{n:'Dumbbell shoulder press',s:3,r:'8–12 reps',feel:'s',where:'Your shoulders',set:'Sit on a bench with a back. Dumbbells up by your ears.',go:'Press them up until your arms are almost straight. Lower back to your ears.',ok:'Your back stays against the bench.',mix:'Arching to push it up. That means go lighter.',swap:'Shoulder press machine.'},
su:{n:'Step-up',s:3,r:'8–10 each leg',feel:'h',where:'The glute of your top leg',set:'Stand in front of a low box or bench. Put one whole foot on it.',go:'Push through the top foot to stand up. Step down slowly.',ok:'Your top leg lifts you, not a jump from the floor.',mix:'Box too high. Knee-height or lower is plenty.',swap:'Walking lunges, or the bottom stair.'},
pal:{n:'Pallof press',s:3,r:'10 each side',feel:'c',where:'Your whole middle',set:'Stand sideways to a cable set at chest height. Hold the handle to your chest with both hands.',go:'Push your hands straight out in front, pause, and bring them back.',ok:'The cable tries to turn you, and you don’t let it.',mix:'Standing too far away or too heavy. Start on the lightest plate.',swap:'Same thing with a band around a pole.'},
sq:{n:'Goblet squat',s:3,r:'8–10 reps',feel:'h',where:'Legs and glutes',set:'Hold one dumbbell against your chest. Feet a bit wider than your hips.',go:'Sit down between your knees as low as feels okay. Stand up through your whole foot.',ok:'Your heels stay down and your chest stays up.',mix:'Knees caving in. Think about pushing them out over your toes.',swap:'Leg press machine.'},
ht2:{n:'Hip thrust, lighter',s:3,r:'12–15 reps',like:'ht',feel:'h',where:'Your glutes',set:'Same setup as the heavy ones, with less weight.',go:'Smooth reps. Squeeze hard for a second at the top of every one.',ok:'Your glutes burn before anything else gets tired.',mix:'Rushing. Slower is harder in a good way.',swap:'Glute bridge on a mat.'},
kb:{n:'Cable kickback',s:3,r:'12 each leg',feel:'h',where:'The glute of the moving leg',set:'Clip the ankle strap to the lowest cable. Hold on to the machine.',go:'Push your heel back behind you, squeeze, and bring it in slowly.',ok:'Your back stays still. It’s a small movement.',mix:'Swinging. Use the lightest plate.',swap:'Donkey kicks on a mat.'},
cr:{n:'Calf raise',s:3,r:'12–15 reps',feel:'a',where:'Your calves',set:'Stand near a wall or machine and rest your hands on it for balance.',go:'Rise up onto your toes, pause, and lower slowly.',ok:'You go all the way up and all the way down.',mix:'Bouncing. Take your time.',swap:'You can do these anywhere.'},
pl:{n:'Plank',s:3,r:'about 10 slow breaths',feel:'c',where:'Your whole middle',set:'Forearms on the mat, elbows under your shoulders, legs straight.',go:'Squeeze your glutes and breathe slowly. Count breaths, not seconds.',ok:'You’re a straight line from head to heels.',mix:'Hips sagging. Drop to your knees, it still counts.',swap:'Plank from your knees.'},
walk:{n:'Treadmill walk',s:1,r:'about 3 songs',feel:'',where:'Nothing special, just moving',set:'Pick any treadmill. Clip the red safety cord to your shirt. Press Quick Start.',go:'Use the speed + button until it’s a comfy walk, around 3.0.',ok:'You could talk or sing along.',mix:'There’s nothing to get wrong here.',swap:'Any bike. Sit, pedal, done.'}};
const W={A:{n:'Heavy glutes',m:['ht','rdl','bss','abd','db']},B:{n:'Upper body and core',m:['lat','row','sp','su','pal']},C:{n:'Glute volume',m:['sq','ht2','kb','cr','pl']}};

// side poses: h hip, s shoulder, a/a2 ankles, w/w2 wrists, k/e bend direction, t/t2 toe offset
const st={h:[180,143],s:[180,73],a:[180,244]};
const POSE={
ht:[{s:[135,186],h:[190,229],a:[262,244],w:[184,212]},{s:[135,186],h:[205,188],a:[262,244],w:[196,171]}],
rdl:[{...st,w:[186,140]},{h:[150,150],s:[214,123],a:[180,244],w:[208,190]}],
bss:[{h:[195,150],s:[202,80],a:[225,244],a2:[110,192],t2:[-14,6],w:[206,146]},{h:[180,196],s:[196,128],a:[225,244],a2:[110,192],t2:[-14,6],w:[200,194]}],
db:[{s:[130,238],h:[200,238],a:[252,186],a2:[252,186],t:[3,-16],t2:[3,-16],w:[134,171],w2:[134,171]},{s:[130,238],h:[200,238],a:[252,186],a2:[302,230],t:[3,-16],t2:[5,-16],w:[134,171],w2:[68,222]}],
row:[{h:[150,200],s:[158,130],a:[246,214],t:[8,-18],w:[224,146]},{h:[150,200],s:[146,130],a:[246,214],t:[8,-18],w:[172,168]}],
su:[{h:[190,148],s:[206,80],a:[245,209],a2:[180,244],w:[209,146]},{h:[243,107],s:[246,37],a:[245,209],a2:[228,188],t2:[18,10],w:[249,103]}],
sq:[{...st,w:[203,88]},{h:[142,205],s:[178,145],a:[180,244],w:[201,160]}],
kb:[{h:[180,146],s:[194,77],a:[180,244],a2:[190,238],w:[250,108]},{h:[180,146],s:[198,79],a:[180,244],a2:[108,214],t2:[3,20],w:[250,108]}],
cr:[{...st,w:[236,106]},{h:[183,124],s:[183,54],a:[182,226],t:[18,24],w:[236,96]}],
pl:[{s:[132,196],h:[200,213],a:[300,237],t:[-3,13],w:[104,245],e:-1},{s:[132,194],h:[200,210],a:[300,237],t:[-3,13],w:[104,245],e:-1}],
walk:[{h:[180,136],s:[184,66],a:[218,232],a2:[142,226],t2:[14,12],w:[158,122],w2:[214,116]},{h:[180,136],s:[184,66],a:[142,226],t:[14,12],a2:[218,232],w:[214,116],w2:[158,122]}],
// front poses: half-widths mirrored around the middle
abd:[{f:1,s:110,h:178,e:[42,144],w:[34,176],k:[18,198],a:[18,244]},{f:1,s:110,h:178,e:[42,144],w:[34,176],k:[58,198],a:[52,244]}],
lat:[{f:1,s:128,h:195,e:[46,98],w:[62,66],k:[26,204],a:[26,244]},{f:1,s:128,h:195,e:[46,156],w:[56,122],k:[26,204],a:[26,244]}],
sp:[{f:1,s:120,h:188,e:[50,143],w:[50,108],k:[30,200],a:[30,244]},{f:1,s:120,h:188,e:[44,92],w:[33,58],k:[30,200],a:[30,244]}],
pal:[{f:1,s:73,h:143,e:[44,102],w:[7,98],k:[20,194],a:[24,244],z:8},{f:1,s:73,h:143,e:[27,104],w:[7,100],k:[20,194],a:[24,244],z:17}]};
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t;
const C={skin:'#4a2f78',far:'#8f78bd',kit:'#b9a7dd',dark:'#2b1b45',hot:'#ff7a59'};
const L=(p,c=C.skin,w=15)=>`<polyline points="${p.map(q=>q.map(v=>v.toFixed(1)).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const O=(p,r,c,x='')=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}" ${x}/>`;
const R=(x,y,w,h,r=5,c=C.kit)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const bell=p=>R(p[0]-17,p[1]-4,34,8,3,C.dark)+R(p[0]-22,p[1]-11,11,22,3,C.dark)+R(p[0]+11,p[1]-11,11,22,3,C.dark);
const plate=(p,r)=>O(p,r,C.dark,'fill-opacity=".88"')+O(p,5,C.kit);
function ik(p,q,l1,l2,b){let dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1;const ux=dx/d,uy=dy/d;d=Math.min(d,l1+l2-.2);const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return[p,[p[0]+ux*a-uy*h*b,p[1]+uy*a+ux*h*b],[p[0]+ux*d,p[1]+uy*d]]}
function figure(id,t){
 id=(M[id]&&M[id].like)||id;const[A,B]=POSE[id],P={};for(const k in{...A,...B})P[k]=(k==='e'&&!A.f)||k==='f'?A[k]:mix(A[k]||[17,6],B[k]||[17,6],t);
 const feel=M[id].feel;let back='',body='',front='',spot=null;
 if(P.f){const c=200,mir=(x,y)=>[[c-x,y],[c+x,y]],[sl,sr]=mir(24,P.s),[hl,hr]=mir(13,P.h),e=mir(...P.e),w=mir(...P.w),k=mir(...P.k),a=mir(...P.a);
  const legs=L([hl,k[0],a[0]])+L([hr,k[1],a[1]])+L([a[0],[a[0][0]-5,a[0][1]+5]])+L([a[1],[a[1][0]+5,a[1][1]+5]]),arms=L([sl,e[0],w[0]],C.skin,13)+L([sr,e[1],w[1]],C.skin,13);
  if(id==='abd'){back=R(160,82,80,120,12)+R(145,190,110,16,8)+R(190,204,20,46,3);front=R(k[0][0]-20,180,11,36,5,C.dark)+R(k[1][0]+9,180,11,36,5,C.dark)}
  if(id==='lat'){back=R(196,-10,8,w[0][1]+8,3)+R(120,-14,160,10,4)+R(160,200,80,12,6)+R(192,210,16,40,3);front=L([[128,w[0][1]+8],[142,w[0][1]],[258,w[0][1]],[272,w[0][1]+8]],C.dark,8)+R(158,184,84,12,6,C.dark)}
  if(id==='sp'){back=R(165,92,70,112,12)+R(152,196,96,14,7)+R(190,208,20,42,3);front=bell(w[0])+bell(w[1])}
  if(id==='pal'){back=R(330,10,18,240,5);front=L([[338,99],[200,99]],C.dark,3)+O([200,99],P.z,C.dark)}
  body=legs+`<path d="M${sl} L${sr} L${hr} L${hl}Z" fill="${C.skin}" stroke="${C.skin}" stroke-width="17" stroke-linejoin="round"/>`+O([c,P.s-32],16,C.skin)+arms;
  if(feel==='h')spot=[[c-15,P.h],[c+15,P.h]];if(feel==='s')spot=id==='lat'?[[c-22,P.s+24],[c+22,P.s+24]]:[sl,sr];if(feel==='c')spot=[[c,(P.s+P.h)/2+8]];
 }else{const leg=(a,c,t)=>{const j=ik(P.h,a,52,52,-1),o=t||[17,6];return L(j,c)+L([j[2],[j[2][0]+o[0],j[2][1]+o[1]]],c,11)},arm=(w,c)=>L(ik(P.s,w,35,35,P.e||1),c,12);
  const d=Math.hypot(P.s[0]-P.h[0],P.s[1]-P.h[1]),hd=[P.s[0]+(P.s[0]-P.h[0])/d*28,P.s[1]+(P.s[1]-P.h[1])/d*28];
  if(id==='ht'){back=R(70,197,82,14,6)+R(80,209,10,41,3)+R(132,209,10,41,3);front=plate([P.h[0]-2,P.h[1]-20],25)}
  if(id==='rdl')front=plate(P.w,21);
  if(id==='bss'){back=R(52,204,82,13,6)+R(62,215,10,35,3)+R(114,215,10,35,3);front=bell([P.w[0],P.w[1]+4])}
  if(id==='su'){back=R(218,221,84,29,5);front=bell([P.w[0],P.w[1]+4])}
  if(id==='row'){back=R(110,210,86,12,6)+R(145,220,12,30,3)+R(256,180,12,70,4)+R(330,60,26,190,5)+L([P.w,[336,146]],C.dark,3);front=L([[P.w[0],P.w[1]-10],[P.w[0],P.w[1]+10]],C.dark,8)}
  if(id==='sq')front=R(P.w[0]-9,P.w[1]-19,18,10,3,C.dark)+R(P.w[0]-4,P.w[1]-12,8,24,3,C.dark)+R(P.w[0]-9,P.w[1]+9,18,10,3,C.dark);
  if(id==='kb'){back=R(256,0,20,250,5)+L([P.a2,[262,240]],C.dark,3)}
  if(id==='cr')back=R(243,0,16,250,4);
  if(id==='db'||id==='pl')back=R(60,250,270,7,3);
  if(id==='walk')back=R(90,240,190,12,6)+L([[272,240],[292,104],[262,104]],C.kit,10);
  body=(P.w2?arm(P.w2,C.far):'')+(P.a2?leg(P.a2,C.far,P.t2):'')+leg(P.a,C.skin,P.t)+L([P.h,P.s],C.skin,25)+O(hd,16,C.skin);
  front=(id==='ht'?front+arm(P.w,C.skin):arm(P.w,C.skin)+front);
  const q={h:P.h,s:[P.s[0],P.s[1]+8],c:[(P.h[0]*.6+P.s[0]*.4),(P.h[1]*.6+P.s[1]*.4)],a:mix(ik(P.h,P.a,52,52,-1)[1],P.a,.45)}[feel];if(q)spot=[q]}
 return `<svg viewBox="${{ht:"45 70 250 195",db:"45 60 290 205",pl:"45 60 295 205"}[id]||"30 -20 340 285"}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${R(30,255,340,3,1,'#cfc1ec')}${back}${body}${(spot||[]).map(p=>O(p,9,C.hot)).join('')}${front}${(spot||[]).length&&id==='ht'?O(P.h,9,C.hot):''}</svg>`}
