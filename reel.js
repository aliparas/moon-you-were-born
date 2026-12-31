// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'This is the moon\nyou were born under', hookTop: 40, bg: '#05060e', split: .66, ready: w => !!w.site,
  music: { root: 57, scale: 'lydian', chords: [0, 1, 4, 0], bpm: 64, lead: 'piano', seed: 29, pad: .85 }, siteSound: .6,
  async play(r) {
    const s = r.win.site, hers = s.date('1999-03-24'), his = s.date('1997-03-01'); s.again(); await r.wait(.6);
    r.code('moon.js', `// a moon month is 29.53 days\nconst age = date =>\n  (date - firstNewMoon) / 29.530588 % 1;\n\nmoon.light(age("24 March 1999"));`, 4); await r.wait(1.8); r.hideHook(); s.travel(hers, r.short ? 4 : 6); await r.wait(r.short ? 4.6 : 7);
    r.code('count.js', `const fullMoons =\n  (today - birthday) / 29.53;`, 1.5); s.tell(); await r.wait(r.short ? 3 : 4.4);
    if (!r.short) { r.code('drag.js', `sky.onDrag = dx => night.add(dx);`, 1.2); await r.drag([[r.W * .3, r.H * .5], [r.W * .62, r.H * .5], [r.W * .3, r.H * .5]], 2.6); await r.wait(.8); s.travel(hers, 1); await r.wait(1.2); }
    r.code('us.js', `const you = moonOf("24 March");     // half\nconst me  = moonOf("1 March");      // the other half\n\nsky.add(you, me);`, 2.4); s.both(hers, his); await r.wait(1.9);
    r.mark('finale'); r.full(1.4); await r.wait(r.short ? 5.4 : 7);
    await r.note('Noor,', 'I looked it up.<br>You really are the other half.', 'Yours, Sam', r.short ? 2.8 : 3.8, 85); await r.fade(.5);
  }
};
