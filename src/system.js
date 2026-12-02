// Maya's fictional signal: flowing geometric marks on black.
// The message influences the pattern; this is not ISCII or a decodable cipher.
export function draw(pen, p, chance, page) {
  const palettes = {
    Danger: ['#f3443e','#ff7359','#c82b36','#ffa179','#e64b66','#f5c5a2'],
    Steady: ['#d3a679','#f0d2a2','#ba7b53','#f6e2c2','#dc9872','#aa765f'],
    Safe: ['#BAB86C','#e1df91','#8da150','#f0e9b3','#b8cf6a','#8b9251'],
    Caution: ['#f2ca42','#ffe47c','#d49a2e','#fff0b0','#efad4e','#dfb950']
  };
  const messages = {
    Danger: ['DO NOT PROCEED','LEAVE THE AREA','CHANGE THE ROUTE'],
    Steady: ['HOLD POSITION','MAINTAIN THE SIGNAL','CONTINUE AS PLANNED'],
    Safe: ['THE ROUTE IS CLEAR','MESSAGE RECEIVED','ALL IS QUIET'],
    Caution: ['WAIT FOR SIGNAL','MOVE WITH CARE','CHECK THE ROUTE']
  };
  const situation = palettes[p.situation] ? p.situation : 'Danger';
  const colors = palettes[situation];
  const w = page.width - page.margin * 2, h = page.height - page.margin * 2;
  const X = x => page.margin + x * w, Y = y => page.margin + y * h;
  const color = () => chance.pick(colors);
  function line(x1,y1,x2,y2) { pen.line(X(x1),Y(y1),X(x2),Y(y2)); }
  function mark(x,y,s,type,col) {
    const sx=s*w, sy=s*h;
    pen.stroke(col).weight(.25).fill('none');
    if(type === 0) pen.fill(col).rect(X(x)-sx/2,Y(y)-sy/2,sx,sy);
    else if(type === 1) pen.rect(X(x)-sx/2,Y(y)-sy/2,sx,sy);
    else if(type === 2) {
      pen.fill(col).rect(X(x)-sx/2,Y(y)-sy/2,sx/2,sy/2);
      pen.rect(X(x),Y(y),sx/2,sy/2);
    } else if(type === 3) {
      line(x-s/2,y,x+s/2,y); line(x,y-s/2,x,y+s/2);
    } else if(type === 4) pen.circle(X(x),Y(y),sx*.3);
    else { line(x-s/2,y-s/2,x+s/2,y+s/2); line(x+s/2,y-s/2,x-s/2,y+s/2); }
  }
  // Curving bands made from fragments rather than solid lines.
  const flows = chance.int(5,8);
  for(let f=0;f<flows;f++){
    const base=chance.range(.16,.84), amp=chance.range(.06,.16);
    const freq=chance.range(6,10), phase=chance.range(0,Math.PI*2);
    const slope=chance.range(-.16,.16), spacing=chance.range(.013,.022);
    const band=chance.int(2,4), col=color();
    for(let x=.05, i=0;x<.95;x+=spacing,i++){
      const center=base+Math.sin(x*freq+phase)*amp+(x-.5)*slope;
      const type=(Math.floor(i/(4+f%4))+f)%6;
      for(let k=-band;k<=band;k++){
        if(chance.random()<.28+Math.abs(k)*.04) continue;
        const y=center+k*spacing;
        if(y<.04||y>.96) continue;
        mark(x,y,spacing*chance.range(.55,.94),type,col);
      }
    }
  }
  // Short blocks of colour punctuate the currents.
  for(let i=0;i<28;i++){
    let x=chance.range(.07,.9), y=chance.range(.07,.93);
    pen.stroke(color()).weight(.2).fill(color())
      .rect(X(x),Y(y),chance.range(.008,.06)*w,chance.range(.004,.018)*h);
  }
  // Message-dependent marks: no plaintext is placed in the picture.
  const message=chance.pick(messages[situation]);
  for(let i=0;i<message.length;i++){
    const b=message.charCodeAt(i), x=.08+((i*67+(b%16)*33)%840)/1000;
    const y=.08+((i*89+Math.floor(b/16)*43)%840)/1000;
    mark(x,y,.008+(b%5)*.001,b%6,colors[b%colors.length]);
    // Binary fragments rendered as short strokes and open circles.
    for(let bit=0;bit<4;bit++){
      const xx=x+.009+bit*.004;
      pen.stroke(colors[(b+2)%colors.length]).weight(.25).fill('none');
      if(b & (1<<bit)) line(xx,y-.003,xx,y+.003);
      else pen.circle(X(xx),Y(y),w*.0015);
    }
  }
  // Sparse specks add texture without filling the black space.
  for(let i=0;i<220;i++){
    pen.stroke(color()).weight(.14).fill('none');
    const x=chance.range(.04,.96),y=chance.range(.04,.96);
    line(x,y,x+.001,y+.001);
  }
}
