// Builds the page from content.js, then wires up the hover scenes.

const site = window.SITE;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

// anything still null in content.js shows up on the page instead of vanishing
function todo(what) {
  return el('p', 'todo', 'TODO: ' + what);
}

function external(a) {
  if (/^https?:/.test(a.getAttribute('href'))) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
  return a;
}

const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function media(item) {
  const frame = el('figure', 'frame frame--' + item.type);

  if (item.type === 'image') {
    const img = el('img');
    img.src = item.src;
    img.alt = item.alt || '';
    img.loading = 'lazy';
    frame.append(img);
  } else if (item.type === 'video') {
    const video = el('video');
    video.src = item.src;
    video.poster = item.poster || '';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', item.label || '');
    // a loop nobody asked for is motion too: offer controls instead
    if (noMotion.matches) video.controls = true;
    else video.autoplay = true;
    frame.append(video);
  } else if (item.type === 'youtube') {
    const iframe = el('iframe');
    iframe.src = item.src;
    iframe.title = item.label || 'Video';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    frame.append(iframe);
  }

  if (item.caption) frame.append(el('figcaption', 'frame__caption', item.caption));
  return frame;
}

function renderNav() {
  const list = document.getElementById('nav');
  site.nav.forEach(function (item) {
    const li = el('li');
    const a = el('a', null, item.label);
    a.href = item.href;
    li.append(a);
    list.append(li);
  });
}

function renderHero() {
  const hero = document.getElementById('hero');
  const text = el('div', 'hero__text');
  text.append(el('p', 'eyebrow', site.hero.eyebrow));
  text.append(el('h1', null, site.hero.headline));
  text.append(el('p', 'hero__sub', site.hero.subline));
  hero.append(text);

  const card = site.hero.card;
  if (card) {
    const link = el('a', 'hero__card');
    link.href = card.href;
    const img = el('img');
    img.src = card.image;
    img.alt = card.alt;
    img.width = 600;
    img.height = 840;
    link.append(img);
    link.append(el('span', 'hero__caption', card.caption));
    hero.append(link);
  }
}

function renderProject(project) {
  const article = el('article', 'project' + (project.feature ? ' project--feature' : ''));
  article.id = project.id;

  const body = el('div', 'project__body');
  body.append(el('h3', null, project.title));
  body.append(el('p', 'project__lede', project.lede));
  project.paragraphs.forEach(function (text) {
    body.append(el('p', null, text));
  });
  if (project.why === null) body.append(todo('one sentence on why I built it.'));
  else if (project.why) body.append(el('p', null, project.why));

  if (project.stack === null) body.append(todo('stack line.'));
  else body.append(el('p', 'stack', project.stack));

  if (project.link) {
    const a = el('a', 'project__cta', project.link.label);
    a.href = project.link.href;
    body.append(external(a));
  }

  const visuals = el('div', 'project__media');
  project.media.forEach(function (item) {
    visuals.append(media(item));
  });

  if (project.scene) {
    const template = document.getElementById(project.scene.template);
    const scene = template.content.firstElementChild.cloneNode(true);
    scene.href = project.scene.href;
    const label = scene.querySelector('.scene__label');
    if (project.scene.label) {
      label.textContent = project.scene.label;
    } else {
      label.remove();
      scene.setAttribute('aria-label', 'Open ' + project.title);
    }
    body.append(scene);
  }

  article.append(visuals, body);

  if (project.steps) {
    const steps = el('ol', 'steps');
    project.steps.forEach(function (step) {
      const li = el('li');
      li.append(el('strong', null, step.title));
      li.append(el('span', null, step.text));
      steps.append(li);
    });
    article.append(steps);
  }

  return article;
}

function renderWork() {
  const work = document.getElementById('work');
  work.append(el('h2', 'section-title', site.work.heading));
  site.work.projects.forEach(function (project) {
    work.append(renderProject(project));
  });
}

function renderAbout() {
  const about = document.getElementById('about');
  const photo = el('img', 'about__photo');
  photo.src = site.about.photo.src;
  photo.alt = site.about.photo.alt;
  photo.loading = 'lazy';
  about.append(photo);

  const text = el('div', 'about__text');
  text.append(el('h2', 'section-title', site.about.heading));
  site.about.paragraphs.forEach(function (paragraph) {
    text.append(el('p', null, paragraph));
  });

  const personal = site.about.personal;
  const line = el('p', 'about__personal');
  line.append(personal.before);
  if (personal.linkHref) {
    const a = el('a', null, personal.linkText);
    a.href = personal.linkHref;
    line.append(external(a));
  } else {
    line.append(personal.linkText);
  }
  line.append(personal.after);
  text.append(line);
  about.append(text);
}

function renderContact() {
  const footer = document.getElementById('contact');
  const wrap = el('div', 'contact');
  wrap.append(el('h2', 'section-title', site.contact.heading));
  const links = el('div', 'contact__links');
  site.contact.links.forEach(function (item) {
    const a = el('a', 'fa ' + item.icon);
    a.href = item.href;
    a.setAttribute('aria-label', item.label);
    links.append(external(a));
  });
  wrap.append(links);
  footer.append(wrap);
}

renderNav();
renderHero();
renderWork();
renderAbout();
renderContact();

// The page is built after load, so a link straight to a section has to be
// honoured by hand.
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

// Hover scenes. Clicking one follows its link, so the animation is driven
// from here instead: it plays on hover, on keyboard focus, and once when the
// scene first scrolls into view — which is how it gets seen on a phone,
// where there is no hover and a tap just navigates.
const scenes = document.querySelectorAll('.scene');

function playScene(scene) {
  if (noMotion.matches || scene.classList.contains('is-playing')) return;
  scene.classList.add('is-playing');
}

scenes.forEach(function (scene) {
  scene.addEventListener('mouseenter', function () {
    playScene(scene);
  });

  scene.addEventListener('focus', function () {
    playScene(scene);
  });

  // every animation in a scene shares one duration, so the first to end
  // means the shot is over and the scene is ready to play again
  scene.addEventListener('animationend', function () {
    scene.classList.remove('is-playing');
  });
});

// play once on the way past, so the animation is not hover-only
if ('IntersectionObserver' in window) {
  const onScreen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        playScene(entry.target);
        onScreen.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  scenes.forEach(function (scene) {
    onScreen.observe(scene);
  });
}
