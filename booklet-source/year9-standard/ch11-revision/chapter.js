// Year 9 standard, Chapter 11: a simple two-page revision worksheet for lessons 11.1 to 11.7, in the Chapter 11
// booklet's violet style. One strip per lesson (its code, title and formula), then two or three easy boxes, lettered
// a, b, c: the question, a number plane where it helps (drawn with the Chapter 11 shapes), room to work and an answer
// line. Page 2 ends with a "How did I go?" tick row. Every answer is calculated here with the Chapter 11 helpers.
//   node build.js year9-standard/ch11-revision     the worksheet and its answers
const fs = require('fs');
const path = require('path');
const { mbPage } = require('../../lib/layout');
const S = require('../ch11-coordinate-geometry/shapes');
const { n, P, mid, frac, lenAns, eq } = require('../ch11-coordinate-geometry/helpers');

// A box: { t, fig, ans: 'AB =' or ['m =', 'c ='], key }.
const box = (b, letter) => `
      <div class="rv-box${b.fig ? ' has-fig' : ''}">
        <p class="rv-q"><b>${letter}</b><span>${b.t}</span></p>
        <div class="rv-mid">${b.fig ? `<div class="rv-fig">${b.fig}</div>` : ''}<div class="rv-work"></div></div>
        <div class="rv-ans">${[].concat(b.ans).map((a) => `<span><b>${a}</b><i></i></span>`).join('')}</div>
      </div>`;
// A lesson strip and its boxes; g shares out the page's height, cols sets the box widths.
const section = (s) => `
    <div class="rv-sec" style="--g:${s.g || 1}">
      <div class="rv-head"><b>${s.code}</b><span class="rv-title">${s.title}</span><span class="rv-hint">${s.hint}</span></div>
      <div class="rv-boxes" style="grid-template-columns:${s.cols || 'repeat(3, minmax(0, 1fr))'}">${s.boxes.map((b, i) => box(b, 'abc'[i])).join('')}</div>
    </div>`;

const A1 = [1, 1], B1 = [4, 5], A2 = [-4, 1], B2 = [2, 5], A3 = [-2, -3], B3 = [2, 5], xs4 = [-2, -1, 0, 1, 2];
const len = (a, b) => lenAns((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2);
const sections = [
  { code: '11.1', title: 'The length of an interval', hint: 'd² = (x₂ − x₁)² + (y₂ − y₁)², then d = √(…)', boxes: [
    { t: 'Find the length of AB.', fig: S.interval(A1, B1, { size: 'mid', k: 2.9, ask: 'AB = ?' }), ans: 'AB =', key: len(A1, B1) },
    { t: 'Find the distance between (0, 0) and (6, 8).', ans: 'd =', key: len([0, 0], [6, 8]) },
    { t: 'Find the length of the interval from (1, 2) to (3, 5), to one decimal place.', ans: 'd =', key: len([1, 2], [3, 5]) },
  ] },
  { code: '11.2', title: 'The midpoint of an interval', hint: 'M = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)', boxes: [
    { t: 'Find the midpoint M of AB.', fig: S.interval(A2, B2, { size: 'mid', k: 2.9, ask: 'M = ?' }), ans: 'M =', key: P(mid(A2, B2)) },
    { t: 'Find the midpoint of (2, 4) and (8, 10).', ans: 'M =', key: P(mid([2, 4], [8, 10])) },
    { t: 'Find the midpoint of (−3, 6) and (5, −2).', ans: 'M =', key: P(mid([-3, 6], [5, -2])) },
  ] },
  { code: '11.3', title: 'The gradient of an interval', hint: 'm = rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁)', boxes: [
    { t: 'Find the gradient of AB.', fig: S.interval(A3, B3, { size: 'mid', k: 2.9, ask: 'm = ?' }), ans: 'm =', key: frac(B3[1] - A3[1], B3[0] - A3[0]) },
    { t: 'Find the gradient of the interval joining (1, 2) and (3, 8).', ans: 'm =', key: frac(6, 2) },
    { t: 'Find the gradient of the interval joining (0, 5) and (4, −3).', ans: 'm =', key: frac(-8, 4) },
  ] },
  { code: '11.4', title: 'Graphing linear equations', hint: 'Substitute each x into the rule, plot the points, then rule the line', cols: 'minmax(0, 2fr) minmax(0, 1fr)', boxes: [
    { t: 'Complete the table of values for y = 2x − 1, then draw the line on the number plane.', fig: S.side([S.table([['x', ...xs4.map(n)], ['y', ...xs4.map(() => '')]], { w: 6, head: 5.5, h: 5.5, title: 'y = 2x − 1' }), S.std('mid', { k: 2.9 })], 5), ans: 'y-values:',
      key: `y = ${xs4.map((x) => n(2 * x - 1)).join(', ')}` },
    { t: 'Does the point (3, 5) lie on the line y = 2x − 1? Show your working.', ans: 'Yes or no:', key: `Yes: 2 × 3 − 1 = 5` },
  ] },
  { code: '11.5', title: 'The gradient–intercept equation', g: 0.5, hint: 'y = mx + c: m is the gradient and c is the y-intercept', boxes: [
    [3, 2], [-2, 5], [1, -4]].map(([m, c]) => ({ t: `Write the gradient and the y-intercept of ${eq(m, c)}.`, ans: ['m =', 'c ='], key: `m = ${n(m)}, c = ${n(c)}` })) },
  { code: '11.6', title: 'Finding the equation of a line', g: 1.25, hint: 'Find m (rise ÷ run) and c (where the line crosses the y-axis), then write y = mx + c', boxes: [
    { t: 'A line has gradient 4 and y-intercept −3. Write its equation.', ans: 'y =', key: eq(4, -3) },
    { t: 'Find the equation of the line.', fig: S.lineAB(2, 1, [0, 1], [2, 5]), ans: 'y =', key: eq(2, 1) },
    { t: 'Find the equation of the line.', fig: S.lineAB(-1, 4, [0, 4], [4, 0]), ans: 'y =', key: eq(-1, 4) },
  ] },
  { code: '11.7', title: 'Solving linear equations graphically', g: 1.25, hint: 'Find where the two lines meet · the solution is the x-value there', boxes: [
    { t: 'Use the graph to solve 2x − 1 = 3.', fig: S.std('big', { lines: [[{ m: 2, c: -1 }, 'y = 2x − 1', 3.2, 'e'], [{ y: 3, dash: true }, 'y = 3', -4.5, 'n']] }), ans: 'x =', key: `x = ${n((3 + 1) / 2)}` },
    { t: 'Use the same graph to solve 2x − 1 = −3.', ans: 'x =', key: `x = ${n((-3 + 1) / 2)}` },
    { t: 'Where do the lines y = x + 1 and y = −x + 3 meet?', fig: S.std('big', { lines: [[{ m: 1, c: 1 }, 'y = x + 1', 4, 'e'], [{ m: -1, c: 3 }, 'y = −x + 3', -2, 'w']] }), ans: 'Point:', key: P([1, 2]) },
  ] },
];

const intro = `
    <div class="rv-name"><span>Name</span><i></i><span>Date</span><i class="short"></i></div>
    <p class="rv-intro">Revise lessons 11.1 to 11.7: one strip for each lesson. Show your working in each box and write your answer on the line. Give answers to <b>one decimal place</b> where needed.</p>`;
const tick = `
    <div class="rv-tick"><b>How did I go?</b> Tick the lessons you can do:${sections.map((s) => `<span><i></i>${s.code}</span>`).join('')}</div>`;

const pageOf = (chapter, list, first) => mbPage(chapter, { code: '11.1–11.7', title: 'Revision worksheet', section: 'Revision', cls: 'rv-page',
  body: `${first ? intro : ''}${list.map(section).join('')}${first ? '' : tick}` });

const chapter = {
  year: 9, number: 11, title: 'Coordinate geometry revision (11.1 to 11.7)', series: 'Year 9 standard',
  fileName: 'Year9-Standard-Ch11-Revision-Worksheet-11.1-11.7', art: 'silver-seahorse', accent: '#3a1d5e', bodyClass: 'theme-mb theme-gold theme-violet',
  homework: false, pagesPerLesson: 2, front: [],
  css: fs.readFileSync(path.join(__dirname, 'revision.css'), 'utf8'),
};
chapter.lessons = [(ch) => ({ code: '11.1–11.7', title: 'Revision worksheet', pages: [pageOf(ch, sections.slice(0, 4), true), pageOf(ch, sections.slice(4), false)],
  answers: sections.map((s) => [`${s.code} ${s.title}`, s.boxes.map((b) => b.key)]) })];

module.exports = chapter;
