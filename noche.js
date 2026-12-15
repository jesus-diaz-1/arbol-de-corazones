// Ilustración original. La semilla fija mantiene la composición al cambiar de pantalla.
(() => {
  let seed = 812
  function rand(n = 1) {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647 * n
  }
  const num = Math.round
  const pick = list => list[Math.floor(rand(list.length))]
  const path = (d, c) => '<path d="'+d+'" fill="'+c+'"/>'
  const dot = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
  const at = (id,x,y,s=1,a=0) => '<use href="#'+id+'" transform="translate('+num(x)+' '+num(y)+') rotate('+num(a)+') scale('+s.toFixed(2)+')"/>'
  const glow = (x,y,s) => at('light',x,y,s)
  const flicker = svg => '<g class="twinkle" style="animation-delay:-'+rand(3).toFixed(2)+'s">'+svg+'</g>'
  const stroke = (d,c,w) => '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>'
  let sky = `<defs>
    <radialGradient id="warm"><stop stop-color="#fff5af"/><stop offset=".12" stop-color="#ffba61" stop-opacity=".65"/><stop offset=".5" stop-color="#ff873d" stop-opacity=".17"/><stop offset="1" stop-color="#ff762e" stop-opacity="0"/></radialGradient>
    <g id="light"><circle r="33" fill="url(#warm)"/><circle r="2.7" fill="#fff9c8"/></g>
    <path id="star" fill="#ffe9bd" d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10"/>
    <linearGradient id="water" x2="0" y2="1"><stop stop-color="#ffac82"/><stop offset=".26" stop-color="#a65577"/><stop offset=".7" stop-color="#442d60"/><stop offset="1" stop-color="#17172c"/></linearGradient>
    <linearGradient id="streak"><stop stop-color="#ffdeab" stop-opacity="0"/><stop offset="1" stop-color="#ffdeab"/></linearGradient>
    </defs>`
  for(let i=0;i<460;i++){
    let x=num(rand(1440)), y=num(rand(590)), s=rand()
    sky+= i<22 ? flicker(at('star',x,y,.3+s*.55)) : dot(x,y,(.4+s).toFixed(1),pick(['#fff9edb0','#ffe0d785','#cacdf477']))
  }
  sky+='<path d="M0 0L157 -52L0 1Z" transform="translate(450 125) rotate(-5)" fill="url(#streak)"/>'+glow(601,60,.45)
  for(let i=0;i<36;i++){
    let x=num(rand(1550)-80),y=num(410+rand(210)),w=num(40+rand(250))
    sky+=path('M'+x+' '+y+'q'+w+' -22 '+(2*w)+' -6l-'+w+' 1z','#feaeaa14')
  }
  // Cordilleras y luces sobre el lago
  for(let i=0;i<3;i++){
    let d='M0 704'
    for(let x=0;x<=1440;x+=6){
      const y=560+i*41+(1-Math.abs(x-760)/760)*55+23*Math.sin(x/143+i*5)+10*Math.sin(x/39+i*4)+rand(6)
      d+='L'+x+' '+num(Math.min(688,y))
    }
    sky+=path(d+'V705Z',['#5b3a68','#3f2b54','#282142'][i])
  }
  sky+=path('M0 694H1440V900H0Z','url(#water)')
  for(let i=0;i<390;i++){
    let x=num(rand(1440)),y=num(695+rand(202)), w=num(4+rand(65))
    sky+=path('M'+x+' '+y+'l'+w+' -1 -'+num(w/2)+' 3z',Math.abs(x-770)<rand(155)?'#ffdf9e9c':pick(['#43245c55','#fca99444','#382a5952']))
    if(i%6===0)sky+=glow(x,689-rand(5),.22+rand(.24))
  }
  document.querySelector('#lake').innerHTML=sky

  // Grupos de follaje, de atrás hacia delante
  const clusters = [
    [290,233,121,97],[468,230,134,100],[397,156,115,91],[209,301,99,72],
    [595,296,123,85],[400,310,115,74],[145,365,88,54],[657,355,86,65],
    [282,152,92,71],[507,128,105,79],[395,110,91,67],[174,250,96,78],
    [619,213,92,79],[327,255,90,72],[476,217,96,64],[96,328,55,56],
    [710,300,61,51],[247,337,75,51],[555,305,81,56],[386,182,64,55]
  ]
  const colors=['#501633','#761b3a','#9c2145','#c82e50','#ed4359','#ff646c','#ff837e','#ffae8e','#ffd7af']
  let tree = `<defs>
    <path id="leaf" d="M0 5C-12 -3 -4 -9 0 -4C4 -9 12 -3 0 5"/>
    <linearGradient id="bark"><stop stop-color="#ed8761"/><stop offset=".12" stop-color="#903c45"/><stop offset=".4" stop-color="#422038"/><stop offset=".85" stop-color="#21152c"/><stop offset="1" stop-color="#59243d"/></linearGradient>
    <g id="lamp">
      <path fill="#452234" d="M-6 -10H6L9 -7V8L5 12H-5L-9 8V-7Z"/>
      <rect x="-8" y="-7" width="16" height="15" rx="4" fill="#ff9b43"/>
      <rect x="-5" y="-7" width="10" height="15" rx="3" fill="#ffeb8a"/>
      <use href="#light" transform="scale(1.6)"/>
      <path stroke="#ea704b" d="M0 11V20"/>
    </g></defs>`
  function leaves([x,y,w,h],layer,index) {
    let group=''
    const n=num(w*h/(layer===0?25:layer===1?67:54))
    for(let j=0;j<n;j++){
      const a=rand(6.283),r=Math.sqrt(rand())*(.88+rand(.27)+.07*Math.sin(5*a))
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r
      const col=Math.max(0,Math.min(8,num((layer===0?1:layer===1?3:5.3)-dy*1.45-dx*.55+rand(2.6)-1.3)))
      const size=(layer===0?1.65:layer===1?1.02:1.12)+rand(.94)
      group+=at('leaf',x+dx*w,y+dy*h,size,rand(100)-50+dx*23).replace('<use ','<use fill="'+colors[col]+'" ')
    }
    const delay=((700-y)/1050+index*.015).toFixed(2)
    return layer===2?'<g class="buds" style="--delay:'+delay+'s">'+group+'</g>':group
  }
  clusters.forEach((c,i)=>tree+=leaves(c,0,i))
  // Tronco curvo, raíces y ramas principales
  tree+=path('M277 764C390 711 378 640 383 600C394 511 365 467 316 421Q242 354 253 259Q267 364 345 401Q318 340 334 288Q331 408 410 450Q465 361 409 283Q456 321 455 385Q493 342 492 273Q510 336 468 408Q552 394 590 319Q576 401 471 444C411 474 397 532 434 616C452 658 428 715 536 764Z','url(#bark)')
  tree+=path('M306 737Q391 706 395 627C404 537 379 529 393 478C385 511 444 604 409 688Q397 725 306 737M405 713Q443 688 421 608Q454 691 478 715Z','#24142d')
  tree+=path('M337 720Q391 688 387 608Q404 688 337 720M381 500Q362 453 321 423Q373 457 381 500','#ef916c')
  const limbs=[
    'M379 493Q337 444 228 422Q140 408 103 342Q161 409 253 405Q344 417 379 468',
    'M425 496Q468 447 580 425Q669 408 689 337Q647 405 560 413Q506 422 437 456',
    'M405 450Q386 357 385 295Q369 244 297 196Q356 228 379 259Q396 194 367 132Q413 190 395 263Q450 226 460 170Q461 228 399 281Q392 352 421 428',
    'M295 403Q287 357 208 333Q145 318 135 259Q163 315 221 321Q272 328 295 370',
    'M520 418Q555 374 627 355Q680 329 683 268Q685 335 629 364Q567 383 544 418'
  ]
  limbs.forEach(d=>tree+=path(d,'#36162e'))
  clusters.forEach(([x,y,w,h],i)=>{
    let sx=x<260?219:x<350?335:x<460?391:x<556?483:596
    let sy=x<260||x>556?409:x<350?399:x<460?358:384
    for(let j=0;j<4;j++){
      let tx=num(x+rand(w*1.6)-w*.8),ty=num(y-rand(h*.8)),cx=num((sx+tx)/2+rand(56)-28),cy=num(sy-24-rand(68))
      tree+=path('M'+sx+' '+sy+'Q'+cx+' '+cy+' '+tx+' '+ty+'Q'+(cx+10)+' '+cy+' '+(sx+5)+' '+sy,'#40162d')
    }
  })
  // Luces en guirnalda y faroles colgantes
  for(const [x,y,u,v,sag] of [[102,363,343,430,96],[425,429,688,358,112],[189,358,418,381,96],[410,345,622,365,88]]){
    tree+=stroke('M'+x+' '+y+'q'+(u-x)/2+' '+sag+' '+(u-x)+' '+(v-y),'#703641',1.6)
    for(let t=.05;t<1;t+=.1)tree+=glow(x+(u-x)*t,y+2*t*(1-t)*sag+t*t*(v-y),.7+rand(.32))
  }
  for(const [x,y,to,s] of [[107,346,478,1],[190,361,545,1.3],[264,352,486,.88],[320,353,563,.75],[497,343,509,.86],[584,336,546,1.32],[666,335,471,.92],[712,320,420,.7]]){
    tree+=stroke('M'+x+' '+y+'V'+to,'#702b3c',1.6)+at('lamp',x,to,s)
  }
  for(let layer=1;layer<=2;layer++)clusters.forEach((c,i)=>tree+=leaves(c,layer,i))
  for(let i=0;i<96;i++){
    let [x,y,w,h]=pick(clusters)
    x+=rand(1.6*w)-w*.8
    y+=rand(h*1.6)-h*.8
    tree+=flicker(glow(x,y,rand(.9)+.44)+(i%3?'':at('star',x,y,.86)))
  }
  for(let i=0;i<30;i++){
    let x=rand(760)+10,y=rand(350)+115
    tree+='<g transform="translate('+num(x)+' '+num(y)+')"><g class="petal" style="animation-delay:-'+rand(7).toFixed(2)+'s" fill="'+pick(colors.slice(4,8))+'">'+at('leaf',0,0,.5+rand(.65),rand(180))+'</g></g>'
  }
  document.querySelector('#tree').innerHTML=tree
  const hill=x=>737+.00018*Math.max(0,720-x,x-1035)**2+7*Math.sin(x/99)
  let shore=path('M0 771Q190 817 356 831T750 900H0Z','#19142e')
  let edge='M0 930'
  for(let x=0;x<=1440;x+=5)edge+='L'+x+' '+num(hill(x)+rand(4))
  shore+=path(edge+'V930Z','#151029')
  for(let i=0;i<2100;i++){
    let x=num(rand(1440)), y=num(Math.min(hill(x),777+x*.21)+rand(154))
    let h=num(5+rand(23)+(x<145||x>1320?rand(94):0)), b=num(rand(h)-h*.6)
    shore+=path('M'+x+' '+y+'q0 -'+num(h/2)+' '+b+' -'+h+'q'+(-b)+' '+num(h*.65)+' 6 '+h,pick(['#1a112d','#110f26','#080d21','#331933']))
    if(i%11===0)shore+=dot(x+b,y-h,num(1+rand(3)),pick(['#ffc698','#cf4658','#a2324f']))
  }
  for(let i=0;i<94;i++){
    let x=rand(1440),y=575+rand(298)
    shore+=flicker(glow(x,y,.28+rand(.86)))
  }
  document.querySelector('#bank').innerHTML=shore
})()
