/* Class details & prerequisites popup (Cost page). Opens from .cls-det[data-class].
   Content: team class descriptions (Nov 24), reconciled with current decisions. */
(function () {
  var BOOK = 'https://gigisbehavior.as.me/schedule/f381a863';
  var PUPPY_BOOK = BOOK; // all classes book through one page (Justin, Nov 24)
  var CALL_URL = 'https://app.vello.idexx.com/book/hcNFo5meTuC2VaM_ydL3mw'; // 1-on-1 books through Vello (team ask, Dec 16), same link as gbs-call-modal.js
  var WEBINAR = 'Complete our complimentary How to Train / Dog Body Language webinar before your first class (added when you book)';
  var VAX = 'Fully vaccinated by a veterinarian against rabies, distemper, parvovirus and Bordetella';
  var FAMILY = 'An adult family member attends every class';
  var C = {
    puppy: { t: 'Puppy Preschool', m: '4-class series · 50 min · Capped at 8 puppies',
      o: 'Designed for young puppies and their families during a critical developmental window. Reward-based, evidence-informed training and structured social experiences build early confidence and the foundational skills that support long-term behavioral health.',
      s: [['Who can attend', ['Puppies 8 to 20 weeks old on the day of class', 'At least one set of vaccines (distemper, parvovirus, Bordetella) from a veterinarian, given at least 7 days before the first class', 'Puppies who can take treats comfortably around other people and dogs', FAMILY]],
          ['Four rotating themes', ['Confident Care: handling, nail trims and mock exams that make vet visits and grooming feel safe', 'Brave Explorers: new surfaces, sounds and puppy-safe obstacles that build curiosity over caution', 'People Are Great: meeting people in hats, costumes and mobility aids', 'Strange Is Safe: gentle exposure to the unexpected, like umbrellas, skateboards and thunder, paired with good things']],
          ['Good to know', ['Themes restart monthly, so there is no wrong week to begin', 'Drop in, buy the 4-class package or both', 'Play sessions are brief, structured and guided by Credentialed Trainers', 'No class on major U.S. holidays']],
          ['Before your first class', [WEBINAR]]] },
    foundations: { t: 'Skills & Manners: Foundations', m: '6-week series · 50 min · Capped at 6 dogs',
      o: 'For dogs and families building foundational skills that translate into real life: clear communication, everyday manners and practical, reward-based training in a structured group setting.',
      s: [['Who can attend', ['Dogs 15 weeks and older', VAX, 'Dogs who are comfortable working around people and other dogs', FAMILY]],
          ['What you\'ll learn', ['Core manners for daily life', 'Foundations of reward-based training', 'Essential cues like sit, leave it, drop it and attention skills', 'Introductory leash skills and structured greetings']],
          ['Good to know', ['Booked as a full 6-week series', 'No class on major U.S. holidays']],
          ['Before your first class', [WEBINAR]]] },
    advanced: { t: 'Skills & Manners: Advanced', m: '6-week series · 50 min · Capped at 6 dogs',
      o: 'Builds on Foundations with more complex cues, impulse control and real-world skills, so good manners hold up in busier, less predictable places.',
      s: [['Who can attend', ['Dogs who have completed Foundations or have equivalent skills', VAX, 'Dogs who are comfortable working around people and other dogs', FAMILY]],
          ['What you\'ll learn', ['More complex cues', 'Impulse control', 'Practicing skills in real-world settings']],
          ['Good to know', ['Booked as a full 6-week series', 'No class on major U.S. holidays']],
          ['Before your first class', [WEBINAR]]] },
    tricks: { t: 'Tricks Classes', m: '8-class series · 50 min',
      o: 'For dogs and families who want to expand skills, build confidence and strengthen engagement. Each class introduces new behaviors and enrichment-based learning in a guided setting.',
      s: [['Who can attend', ['Dogs 20 weeks and older', VAX, 'Dogs who are comfortable working in a group', FAMILY]],
          ['Recommended', ['Skills & Manners Foundations, or equivalent foundational skills']],
          ['Good to know', ['Eight rotating classes, each with a new trick, then the series repeats', 'Join any week. Drop in, buy a 4-class package or both', 'Ask about evaluation for trick title recognition when your dog is ready']],
          ['Before your first class', [WEBINAR]]] },
    oneonone: { t: 'Skills & Manners: 1-on-1', m: '6 sessions · In person at Gigi\'s',
      o: 'The Skills & Manners curriculum, delivered 1-on-1 with a Credentialed Trainer. The same skills as group classes, without the group.',
      s: [['Who it\'s for', ['Families who need schedule flexibility', 'Dogs who do better in a quieter setting']],
          ['What you\'ll learn', ['The full Skills & Manners Foundations or Advanced curriculum']],
          ['Before your first session', [FAMILY, WEBINAR]]] }
  };
  var wrap, last;
  function build() {
    wrap = document.createElement('div');
    wrap.className = 'cnm cd'; wrap.hidden = true;
    wrap.innerHTML = '<div class="cnm-backdrop" data-cd-close></div><div class="cnm-panel cd-panel" role="dialog" aria-modal="true" aria-labelledby="cd-h"><button type="button" class="cnm-x" data-cd-close aria-label="Close">&times;</button><p class="eyebrow">Details &amp; prerequisites</p><h2 class="h2-sm" id="cd-h"></h2><p class="meta cd-m"></p><p class="muted cd-o"></p><div class="cd-secs"></div><a class="btn btn-butter mt-m cd-book" target="_blank" rel="noopener" data-quiz-trigger="training" href="' + BOOK + '">Book now</a></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) {
      if (e.target.closest('[data-cd-close]')) close();
      else if (e.target.closest('[data-quiz-trigger], .cd-book')) close(true);
    });
  }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; }
  function open(k) {
    var c = C[k]; if (!c) return;
    if (!wrap) build();
    last = document.activeElement;
    wrap.querySelector('#cd-h').textContent = c.t;
    wrap.querySelector('.cd-m').textContent = c.m;
    wrap.querySelector('.cd-o').textContent = c.o;
    var bk = wrap.querySelector('.cd-panel .cd-book'); var u = k === 'puppy' ? PUPPY_BOOK : BOOK; bk.href = u;
    // 1-on-1 books directly; group classes run the readiness quiz first
    if (k === 'oneonone') { bk.href = CALL_URL; bk.textContent = 'Book a call'; bk.removeAttribute('data-quiz-trigger'); bk.removeAttribute('data-book-url'); } else { bk.textContent = 'Book now'; bk.setAttribute('data-quiz-trigger', 'training'); bk.setAttribute('data-book-url', u); }
    var box = wrap.querySelector('.cd-secs'); box.innerHTML = '';
    // Checklist first: "Who can attend" merged into "Before your first class/session" (checkmarks).
    // Everything else renders as plain bullets.
    var checks = [], beforeTitle = 'Before your first class', rest = [];
    c.s.forEach(function (sec) {
      if (sec[0] === 'Who can attend') checks = sec[1].concat(checks);
      else if (/^Before your first/.test(sec[0])) { beforeTitle = sec[0]; checks = checks.concat(sec[1]); }
      else rest.push(sec);
    });
    function addSec(title, items, cls) {
      var d = el('div', 'cd-sec'); d.appendChild(el('p', 'cd-h', title));
      var ul = el('ul', cls); items.forEach(function (t) { ul.appendChild(el('li', '', t)); });
      d.appendChild(ul); box.appendChild(d);
    }
    if (checks.length) addSec(beforeTitle, checks, 'ticks muted');
    rest.forEach(function (sec) { addSec(sec[0], sec[1], 'cd-bullets muted'); });
    wrap.hidden = false; document.documentElement.classList.add('cnm-lock');
    wrap.querySelector('.cd-panel').scrollTop = 0;
    wrap.querySelector('.cnm-x').focus();
  }
  function close(keep) {
    if (!wrap || wrap.hidden) return;
    wrap.hidden = true;
    if (!document.querySelector('.cnm:not([hidden])')) document.documentElement.classList.remove('cnm-lock'); // keep the lock if the call popup just opened
    if (!keep && last && last.focus) last.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.cls-det[data-class]');
    if (!a) return; e.preventDefault(); open(a.getAttribute('data-class'));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
