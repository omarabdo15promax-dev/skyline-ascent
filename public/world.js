(function(root){
  const platforms=[], decor=[]; let seed=72619; const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
  const palette=['#435363','#51616a','#8b5942','#a29b82','#65717a','#365c68'];
  function box(x,y,z,w,h,d,c,kind='box',rot=0){decor.push({x,y,z,w,h,d,c,kind,rot});}
  function pad(x,y,z,w,d,c,h=.48){platforms.push({x,y,z,w,d,h,c}); box(x,y-h/2,z,w,h,d,c);}
  pad(0,0,0,22,22,'#58626a',1);
  // Original route: a rising helix of architectural debris, ending above the clouds.
  let x=0,z=0,y=0,angle=0; const count=184;
  for(let i=1;i<=count;i++){
    const section=Math.floor((i-1)/23), wide=i%8===0||i===count;
    angle+=.19+(rnd()-.5)*.24; const dist=i===1?3.5:2.8+rnd()*1.0;
    x+=Math.cos(angle)*dist; z+=Math.sin(angle)*dist; y+=i===1?.9:.90+rnd()*.45;
    const w=wide?4.8:1.9+rnd()*.75, d=wide?4.4:1.9+rnd()*.75;
    const c=section===7?'#9eb2be':palette[section%palette.length];
    pad(x,y,z,w,d,c,wide?.65:.42);
    if(section===0||section===2){ // derelict rooftops and cargo
      if(wide){box(x,y-2.0,z,w*.92,3.1,d*.9,'#394753');for(let k=-1;k<=1;k++)box(x+k*w*.25,y-1.3,z-d*.46,w*.15,.65,.06,'#7595a0');}
      else {box(x,y-.70,z,w*.92,.65,d*.92,i%2?'#9c6147':'#415c67'); for(let k=0;k<4;k++)box(x-w*.40+k*w*.26,y-.68,z+d*.47,.055,.65,.04,'#252f36');}
    }else if(section===1||section===4){ // vehicle roofs, trucks and train cars
      box(x,y-.73,z,w*.95,.8,d*.95,i%3===0?'#b9a06c':'#486e7b'); box(x,y-1.04,z,w*.96,.15,d*.97,'#202c36');
      for(const s of [-1,1])for(const t of [-1,1])box(x+s*w*.47,y-1.14,z+t*d*.30,.36,.53,.53,'#222831','cylinder',Math.PI/2);
      box(x,y-.61,z,w*.75,.30,.06,'#a4c3cb');
    }else if(section===3||section===5){ // crane and scaffold structures
      for(const s of [-1,1]){box(x+s*w*.42,y-1.7,z-d*.40,.10,2.8,.10,'#c59b58');box(x+s*w*.42,y-1.7,z+d*.40,.10,2.8,.10,'#c59b58');}
      box(x,y-2.75,z,w,.10,.12,'#b18b4d'); box(x,y-.22,z,w*.95,.06,d*.96,'#7a858b');
    }else{ // sky islands and giant geometric ruins
      box(x,y-1.0,z,w*.80,1.4,d*.8,'#526d79','rock'); if(wide)box(x,y-2.3,z,w*.65,2,d*.65,'#627783','rock');
    }
    if(i%23===0){box(x,y+.5,z-d*.46,w*.82,1,.09,'#d9aa63');box(x,y+1.05,z-d*.46,w*.85,.08,.12,'#f6d28a');}
  }
  // Background city with original procedural silhouettes; these are scenery, not route geometry.
  for(let i=0;i<100;i++){const a=rnd()*Math.PI*2,r=32+rnd()*83,bx=Math.cos(a)*r,bz=Math.sin(a)*r,h=4+rnd()*22,w=3+rnd()*6,d=3+rnd()*6;box(bx,h/2-3,bz,w,h,d,i%3?'#3b4954':'#4a525a'); for(let j=1;j<h-2;j+=3)for(let k=-1;k<=1;k++)box(bx+k*w*.24,j-2,bz+d/2+.015,w*.13,.75,.035,'#82939a');}
  for(let i=0;i<5;i++){let bx=-35+i*18,bz=-36,h=27+i*6;box(bx,h/2,bz,.85,h,.85,'#b88d49');box(bx+6,h,bz,15,.42,.55,'#c29b52');box(bx+12,h-4,bz,.06,8,.06,'#49515a');}
  box(0,-2.5,0,260,1,260,'#303e48');
  const summit={x,y,z};
  const physics={speed:5.8,run:7.5,jump:7.5,gravity:15.5,radius:.24};
  function step(p,input,dt){
    let a=Math.max(-1,Math.min(1,input.x||0)), b=Math.max(-1,Math.min(1,input.z||0)); const l=Math.hypot(a,b); if(l>1){a/=l;b/=l;}
    const speed=input.run?physics.run:physics.speed, k=Math.min(1,dt*(p.ground?15:6));p.vx+=(a*speed-p.vx)*k;p.vz+=(b*speed-p.vz)*k;
    if(input.jump&&!p.jumpHeld&&p.ground){p.vy=physics.jump;p.ground=false;}p.jumpHeld=!!input.jump;
    let oldY=p.y; p.x+=p.vx*dt;p.z+=p.vz*dt;p.vy-=physics.gravity*dt;p.y+=p.vy*dt;p.ground=false;
    if(p.vy<=0){let hit=null; for(const q of platforms){if(oldY>=q.y-.045&&p.y<=q.y+.001&&Math.abs(p.x-q.x)<=q.w/2+physics.radius*.45&&Math.abs(p.z-q.z)<=q.d/2+physics.radius*.45&&(!hit||q.y>hit.y))hit=q;}if(hit){p.y=hit.y;p.vy=0;p.ground=true;}}
    if(l>.12)p.yaw=Math.atan2(a,b);
    if(p.y< -12||Math.abs(p.x)>150||Math.abs(p.z)>150){p.x=0;p.y=0;p.z=0;p.vx=p.vy=p.vz=0;p.ground=true;p.falls=(p.falls||0)+1;}
    p.best=Math.max(p.best||0,p.y);return p;
  }
  const out={platforms,decor,summit,physics,step}; if(typeof module!=='undefined')module.exports=out;else root.World=out;
})(typeof window!=='undefined'?window:globalThis);
