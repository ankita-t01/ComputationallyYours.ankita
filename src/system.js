// Maya's signal system: seeded carrier and interference marks surround
// a fixed message encoding. The signal layer is independent of the seed.
export function draw(pen, p, chance, page) {
  const palettes = {
    Danger: ['#f3443e','#ff7359','#c82b36','#ffa179','#e64b66','#f5c5a2'],
    Steady: ['#d3a679','#f0d2a2','#ba7b53','#f6e2c2','#dc9872','#aa765f'],
    Safe: ['#BAB86C','#e1df91','#8da150','#f0e9b3','#b8cf6a','#8b9251'],
    Caution: ['#f2ca42','#ffe47c','#d49a2e','#fff0b0','#efad4e','#dfb950']
  };

  const situation = palettes[p.situation] ? p.situation : 'Danger';
  const colors = palettes[situation];
  const message = Array.from(String(p.message || 'DO NOT PROCEED').normalize('NFC').toUpperCase()).slice(0, 32);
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

  // Carrier: seed changes these fragmented, curving bands.
  pen.layer('carrier');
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

  // Interference: interruptions and specks make the carrier feel painted.
  pen.layer('interference');
  for(let i=0;i<28;i++){
    const x=chance.range(.07,.9), y=chance.range(.07,.93);
    pen.stroke(color()).weight(.2).fill(color())
      .rect(X(x),Y(y),chance.range(.008,.06)*w,chance.range(.004,.018)*h);
  }
  for(let i=0;i<220;i++){
    pen.stroke(color()).weight(.14).fill('none');
    const x=chance.range(.04,.96),y=chance.range(.04,.96);
    line(x,y,x+.001,y+.001);
  }

  // Signal: each character is a 21-bit code point. Its position is fixed,
  // so new seeds vary the painting without changing the encoded message.
  pen.layer('signal');
  const cell = message.length ? .84 / message.length : .84;
  message.forEach((character, i) => {
    const code = character.codePointAt(0);
    const x = .08 + i * cell;
    const t = (i + .5) / message.length;
    const y = .18 + t * .64 + Math.sin(i * 1.7) * .025;
    const glyphSize = Math.min(.012, cell * .65);
    const glyphColor = colors[(code + i) % colors.length];
    mark(x + cell * .48, y, glyphSize, (code + i) % 6, glyphColor);

    const bitStep = cell / 22;
    for(let bit=0;bit<21;bit++){
      const xx = x + bitStep * (bit + 1);
      pen.stroke(colors[(code + bit + i) % colors.length]).weight(.25).fill('none');
      if(code & (1 << bit)) line(xx,y-.003,xx,y+.003);
      else pen.circle(X(xx),Y(y),w*.0012);
    }
  });
}
