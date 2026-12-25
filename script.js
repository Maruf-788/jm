const $ = s => document.querySelector(s), C = window.CONFIG;
$('#date').textContent = C.date; $('#msg').textContent = C.message;
$('#gallery').innerHTML = C.photos.map(([f,c]) => `<figure><img src="assets/photos/${f}" alt="Jasmine" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('');

function rain(chars, n) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = chars[i % chars.length];
    s.style.cssText = `left:${Math.random()*100}%;font-size:${12+Math.random()*16}px;animation-duration:${3+Math.random()*4}s;animation-delay:${Math.random()*2}s`;
    s.onanimationend = () => s.remove();
    $('#fx').append(s);
  }
}

// Music and sounds (only after she taps)
let ctx, playing = false, loop, song;
function tone(f, t=0, d=.5, v=.06) {
  const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + t;
  o.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.001, at+d);
  o.connect(g).connect(ctx.destination); o.start(at); o.stop(at+d);
}
const audio = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); };
function melody() { [262,330,392,523,220,262,330,440,175,220,262,349,196,247,294,392].forEach((f,i) => tone(f, i*.45, 1.2, .05)); }
$('#music').onclick = () => {
  audio(); playing = !playing;
  $('#music').textContent = playing ? '🎵 Music on' : '🔇 Music off';
  $('#music').setAttribute('aria-pressed', playing);
  clearInterval(loop); song?.pause();
  if (!playing) return ctx.suspend();
  song ||= Object.assign(new Audio(C.music), {loop:true, volume:.5});
  song.play().catch(() => { if (playing) { melody(); loop = setInterval(melody, 7200); } });
};
const chime = () => { if (playing) [660,880,1320].forEach((f,i) => tone(f, i*.1)); };

// Scenes
let timer;
function go(id) {
  clearInterval(timer);
  document.querySelectorAll('section').forEach(s => s.classList.toggle('on', s.id === id));
  scrollTo(0,0); chime();
  if (id === 's1') reset();
  if (id === 's3') countdown();
  if (id === 's4') rain(['🎉','🎊','💗','✨'], 70);
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

function countdown() {
  let n = 3; $('#count').textContent = n; $('#count').hidden = false;
  $('#env').hidden = $('#hint').hidden = true; $('#env').classList.remove('open');
  rain(['💗','✨','💕'], 40);
  timer = setInterval(() => {
    if (--n) return $('#count').textContent = n;
    clearInterval(timer); $('#count').hidden = true; $('#env').hidden = $('#hint').hidden = false;
  }, 1000);
}
$('#env').onclick = () => {
  if ($('#env').classList.contains('open')) return;
  $('#env').classList.add('open'); chime(); setTimeout(() => go('s4'), 1100);
};

// Bouquet
const rose = (x,y,c) => `<g transform="translate(${x} ${y})"><g class="fl"><circle r="30" fill="${c}"/><path d="M-22 4Q0 32 23 2M-17-10Q4-30 20-7M-10 8Q-18-14 4-13Q18-6 8 7Q-4 14-4 0Q2-7 7 0" fill="none" stroke="#a80f58" stroke-width="3" stroke-linecap="round"/></g></g>`;
const tulip = (x,y) => `<g transform="translate(${x} ${y})"><g class="fl"><path d="M-20-22L-8-8L0-28L8-8L20-22Q28 25 0 26Q-28 25-20-22Z" fill="#ff9ac4"/></g></g>`;
const breath = [[55,120],[90,70],[150,40],[215,48],[262,85],[292,135],[40,165],[180,75],[120,105],[245,150]]
  .map(([x,y]) => `<g transform="translate(${x} ${y})"><g class="fl" fill="#fff"><circle r="6"/><circle cx="14" cy="6" r="4"/><circle cx="3" cy="15" r="5"/></g></g>`).join('');
$('#bouquet').innerHTML = `<svg viewBox="0 0 340 400">
<path d="M20 140L90 105L170 150L250 100L320 140L190 385H150Z" fill="#ffc2da"/>
<path d="M90 180L170 320M170 130V320M250 180L170 320M120 130L170 320M220 120L170 320" stroke="#3f8f5a" stroke-width="7"/>
${breath}${tulip(75,150)}${tulip(268,155)}${tulip(172,80)}${rose(120,140,'#ff4f9a')}${rose(218,130,'#f7308a')}${rose(170,170,'#ff77b0')}${rose(122,205,'#f7308a')}${rose(220,202,'#ff4f9a')}
<path d="M20 140Q90 260 190 245L150 385ZM320 140Q260 260 150 245L190 385Z" fill="#ffe0ec" stroke="#ff8fbd" stroke-width="2"/>
<g id="ribbon" fill="#d6147a"><path d="M170 290Q100 250 115 295Q125 320 170 298Q215 320 225 295Q240 250 170 290ZM164 295L135 355L155 348L175 298ZM176 295L205 355L185 348L165 298Z"/></g></svg>`;
let bloomT, petals;
$('#bouquet').onclick = () => {
  if ($('#bouquet').classList.contains('open')) return;
  $('#bouquet').classList.add('open'); $('#tap').hidden = true; chime();
  const drop = () => rain(['🌸','✨','💗'], 18); drop(); petals = setInterval(drop, 2500);
  bloomT = setTimeout(() => { $('#final').hidden = false; }, 1800);
};
function reset() {
  clearTimeout(bloomT); clearInterval(petals);
  $('#bouquet').classList.remove('open'); $('#final').hidden = true; $('#tap').hidden = false;
}
