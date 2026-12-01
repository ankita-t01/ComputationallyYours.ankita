// Where to Look · Maya's fictional meeting signs.
// Message-bearing shapes are fixed by the choices; the seed changes the hills.
export function draw(pen, p, chance, page) {
  const left = page.margin, top = page.margin;
  const w = page.width - 2 * left, h = page.height - 2 * top;
  const X = n => left + n * w, Y = n => top + n * h;
  const line = (a,b,c,d) => pen.line(X(a), Y(b), X(c), Y(d));
  const poly = points => pen.polyline(points.map(([a,b]) => [X(a), Y(b)]));
  pen.stroke(p.ink).weight(p.pen).fill('none');

  // A double frame and a quiet band of repeated border marks.
  pen.rect(left, top, w, h);
  pen.rect(left + 5, top + 5, w - 10, h - 10);
  for (let i = 0; i < 27; i++) {
    const q = 0.045 + i * 0.035;
    line(q, 0.025, q + 0.009, 0.034);
    line(q, 0.975, q + 0.009, 0.966);
  }

  // Landscape lines vary smoothly with the seed. Their limits keep all
  // marks within the frame and leave the signs unchanged.
  function hill(base, row, amplitude) {
    const points = [];
    for (let i = 0; i <= 100; i++) {
      const t = 0.02 + 0.96 * i / 100;
      points.push([t, base + (chance.noise(t * 4, row) - 0.5) * amplitude]);
    }
    poly(points);
  }
  hill(0.62, 1.2, 0.075);
  hill(0.70, 2.4, 0.09);
  hill(0.78, 3.6, 0.085);
  hill(0.86, 5.1, 0.065);
  hill(0.93, 6.4, 0.045);

  // Hilltop fort: terraces, ramparts, battlements and a gate.
  poly([[0.34,0.63],[0.37,0.59],[0.63,0.59],[0.67,0.63]]);
  poly([[0.38,0.59],[0.38,0.55],[0.62,0.55],[0.62,0.59]]);
  line(0.38,0.57,0.62,0.57);
  for (let i = 0; i < 8; i++) {
    const a = 0.382 + i * 0.030;
    poly([[a,0.55],[a,0.542],[a+0.014,0.542],[a+0.014,0.55]]);
  }
  poly([[0.47,0.59],[0.47,0.567],[0.48,0.558],[0.52,0.558],[0.53,0.567],[0.53,0.59]]);
  line(0.50,0.56,0.50,0.59);
  for (let i = 0; i < 7; i++) {
    const a = 0.37 + i * 0.043;
    line(a,0.615,a+0.018,0.603);
  }

  // Small ink strokes give the hills texture without encoding the message.
  for (let i = 0; i < 70; i++) {
    const a = chance.range(0.05, 0.93);
    const b = chance.range(0.81, 0.94);
    const length = chance.range(0.008, 0.026);
    line(a, b, a + length, b - 0.004);
  }

  // The birds are always drawn in the same positions: only their
  // orientation encodes whether Maya wants the recipient to meet.
  function bird(cx, cy, direction) {
    const d = direction;
    poly([[cx-d*0.045,cy+0.008],[cx-d*0.025,cy+0.002],
      [cx-d*0.012,cy-0.013],[cx+d*0.012,cy-0.014],
      [cx+d*0.024,cy-0.008],[cx+d*0.029,cy],
      [cx+d*0.012,cy+0.010],[cx-d*0.016,cy+0.013],
      [cx-d*0.045,cy+0.008]]);
    line(cx+d*0.029,cy-0.002,cx+d*0.040,cy+0.001);
    poly([[cx-d*0.02,cy+0.003],[cx,cy+0.004],[cx+d*0.012,cy-0.004]]);
    pen.circle(X(cx+d*0.018),Y(cy-0.009),0.65);
    line(cx-d*0.035,cy+0.008,cx-d*0.060,cy+0.020);
  }
  const meeting = p.meeting === 'Meet';
  bird(0.35, 0.28, meeting ? 1 : -1);
  bird(0.65, 0.28, meeting ? -1 : 1);

  // Time and location are omitted when the instruction is not to meet.
  if (meeting) {
    line(0.40,0.385,0.60,0.385);
    line(0.40,0.397,0.60,0.397);
    const circleY = p.time === 'Before sunset' ? 0.352 : 0.430;
    pen.circle(X(0.5), Y(circleY), w * 0.025);
    const markX = p.place === 'First location' ? 0.19 : 0.81;
    line(markX,0.905,markX,0.928);
    line(markX-0.009,0.928,markX+0.009,0.928);
  }
}
