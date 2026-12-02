// WHERE TO LOOK — a fictional rule-based message system for Maya.
// The palette and layered page are a contemporary response to Deccani painting;
// this is not a historical reconstruction or a real secure communication system.
export function draw(pen, p, chance, page) {
  const l = page.margin, t = page.margin, w = page.width - 2*l, h = page.height - 2*t;
  const X = x => l + x*w, Y = y => t + y*h;
  const outline = p.finish === 'Outline guide';
  const ink = '#40322d', paper = '#f5ebd7';
  const col = c => outline ? 'none' : c;
  function style(fill, width=0.45, stroke=ink) { pen.stroke(stroke).weight(width).fill(col(fill)); }
  function line(x1,y1,x2,y2) { pen.fill('none').line(X(x1),Y(y1),X(x2),Y(y2)); }
  function shape(points, fill, width=0.45) {
    style(fill,width); pen.polyline(points.map(([x,y]) => [X(x),Y(y)]), true);
  }
  function path(points) { pen.fill('none').polyline(points.map(([x,y]) => [X(x),Y(y)])); }
  function box(x,y,a,b,fill,width=0.45) { style(fill,width); pen.rect(X(x),Y(y),a*w,b*h); }
  function circ(x,y,r,fill) { style(fill); pen.circle(X(x),Y(y),r*w); }

  // The seed selects a coordinated palette as well as the hill shapes.
  // Colour never carries a message, so it cannot change the code.
  const palettes = [
    ['#9c4939','#d2a45f','#b9c4b5','#c5ad83','#8d9a79','#b88464','#d6b27b'],
    ['#664c52','#c99472','#aab8c0','#d1af91','#9b806f','#866c65','#c8a883'],
    ['#7a4a38','#dfba76','#bac7a6','#cda578','#6d8c76','#ae735a','#d7bb85'],
    ['#3e5d60','#bc936d','#c9bfa8','#b59b80','#778e87','#a37970','#d0ab7f'],
    ['#7d5153','#caab7a','#b6b2c2','#d0ad9b','#879274','#a76c60','#dbb785']
  ];
  const palette = chance.pick(palettes);
  // Painted frame and sky, built with opaque shapes, suitable for colour SVG/PNG.
  box(0,0,1,1,palette[0],0.7);
  box(0.025,0.025,0.95,0.95,palette[1]);
  box(0.045,0.045,0.91,0.91,palette[2]);
  style('none',0.35);
  for(let i=0;i<24;i++) {
    let q=0.06+i*0.038;
    line(q,0.013,q+0.012,0.013);
    line(q,0.987,q+0.012,0.987);
  }
  // Seed changes the silhouette of the hills and foreground marks only.
  function hill(base, row, amp, fill) {
    const points=[];
    for(let i=0;i<=72;i++) {
      let x=0.045+0.91*i/72;
      points.push([x,base+(chance.noise(x*3.8,row)-0.5)*amp]);
    }
    points.push([0.955,0.955],[0.045,0.955]);
    shape(points,fill,0.35);
  }
  hill(0.57,1.7,0.14,palette[3]);
  hill(0.66,3.3,0.16,palette[4]);
  hill(0.77,5.0,0.15,palette[5]);
  hill(0.86,6.2,0.12,palette[6]);

  // Fort: geometric terraces and fine ink details, not a reconstruction.
  shape([[0.28,0.635],[0.34,0.55],[0.66,0.55],[0.72,0.635]],'#946f59');
  box(0.335,0.49,0.33,0.075,'#b47b5b');
  box(0.37,0.46,0.26,0.035,'#d2a475');
  for(let i=0;i<9;i++) box(0.338+i*0.036,0.48,0.018,0.014,'#b47b5b',0.3);
  shape([[0.475,0.565],[0.475,0.52],[0.485,0.51],[0.515,0.51],[0.525,0.52],[0.525,0.565]],'#51443d');
  style('none',0.35);
  line(0.335,0.535,0.665,0.535);
  for(let i=0;i<7;i++) line(0.31+i*0.06,0.615,0.33+i*0.06,0.595);

  // Three clearly separated route lines immediately below the fort.
  // Straight means safe; a repeated stepped wave means unsafe.
  style('none',1.0);
  for(let n=0;n<3;n++) {
    let base=0.675+n*0.014;
    if(p.route === 'Safe') line(0.32,base,0.68,base);
    else {
      const pts=[];
      for(let i=0;i<=36;i++) pts.push([0.32+i*0.01,base+(i===0||i===36?0:(i%2?0.004:-0.004))]);
      path(pts);
    }
  }
  // Uncoded background texture; does not touch the route sign.
  style('none',0.3);
  for(let i=0;i<55;i++) {
    let a=chance.range(0.07,0.92), b=chance.range(0.79,0.93);
    line(a,b,a+chance.range(0.006,0.018),b-0.003);
  }

  // The two large birds identify the people; small companions are placed
  // outside each pair so the main birds' facing direction stays legible.
  function bird(cx,cy,d,s,fill) {
    const pts=[[-0.039,0.006],[-0.02,0],[-0.006,-0.012],[0.014,-0.012],
      [0.026,-0.005],[0.030,0],[0.013,0.009],[-0.015,0.011],[-0.039,0.006]];
    shape(pts.map(([a,b])=>[cx+d*a*s,cy+b*s]),fill,0.45);
    style('none',0.42); line(cx+d*0.03*s,cy,cx+d*0.040*s,cy+0.002*s);
    line(cx-d*0.035*s,cy+0.006*s,cx-d*0.052*s,cy+0.014*s);
    path([[cx-d*0.014*s,cy+0.002*s],[cx+d*0.003*s,cy+0.004*s],[cx+d*0.012*s,cy-0.003*s]]);
    style(ink,0.25); pen.circle(X(cx+d*0.018*s),Y(cy-0.008*s),0.55);
  }
  const meet = p.meeting === 'Meet';
  bird(0.35,0.265,meet?1:-1,1,'#eee1c6');
  bird(0.65,0.265,meet?-1:1,1,'#eee1c6');
  if(meet && (p.partners === 'Left person' || p.partners === 'Both')) bird(0.245,0.285,1,0.60,'#d6a658');
  if(meet && (p.partners === 'Right person' || p.partners === 'Both')) bird(0.755,0.285,-1,0.60,'#d6a658');

  if(meet) {
    // Draw the sun first, so the pair of lines remain visible across midday.
    const sunY = p.time === 'Morning' ? 0.355 : p.time === 'Midday' ? 0.400 : 0.447;
    if(p.time === 'Night') {
      // A genuine crescent silhouette in both colour and outline modes.
      const cx=X(0.5), cy=Y(0.40), r=w*0.027;
      style('#e4c984',0.6);
      pen.path(`M ${cx} ${cy-r} A ${r} ${r} 0 1 0 ${cx} ${cy+r} A ${r*0.65} ${r} 0 0 1 ${cx} ${cy-r} Z`);
    } else circ(0.5,sunY,0.027,'#e4c984');
    style('none',0.8); line(0.405,0.391,0.595,0.391); line(0.405,0.409,0.595,0.409);

    // Keep the previously agreed location code: a small marker at left or right.
    const q=p.place === 'First location'?0.16:0.84;
    style('none',0.75); line(q,0.91,q,0.935); line(q-0.012,0.935,q+0.012,0.935);
  }
}

