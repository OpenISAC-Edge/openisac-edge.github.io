const header = document.querySelector('.site-header');
const mainNav = header.querySelector('nav');
const menuToggle = header.querySelector('.menu-toggle');
const productsMenu = header.querySelector('.product-menu');
const compact = window.matchMedia('(max-width: 760px)');

function closeNavigation() {
  productsMenu.open = false;
  menuToggle.setAttribute('aria-expanded', 'false');
}

function setLayout() {
  closeNavigation();
  menuToggle.hidden = !compact.matches;
}

setLayout();
compact.addEventListener('change', setLayout);
header.classList.add('enhanced');

menuToggle.addEventListener('click', () => {
  if (menuToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
  } else {
    menuToggle.setAttribute('aria-expanded', 'true');
    mainNav.querySelector('a').focus();
  }
});
document.addEventListener('click', event => {
  if (!productsMenu.contains(event.target)) productsMenu.open = false;
  if (!header.contains(event.target) || event.target.closest('a')) closeNavigation();
});
document.addEventListener('focusin', event => {
  if (!productsMenu.contains(event.target)) productsMenu.open = false;
  if (!header.contains(event.target)) closeNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (productsMenu.open) {
    productsMenu.open = false;
    productsMenu.querySelector('summary').focus();
  } else if (menuToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    menuToggle.focus();
  }
});

// The homepage navigation follows the section at the top of the viewport.
if (document.querySelector('#overview')) {
  const items = [...mainNav.querySelectorAll('[data-section]')];
  const sections = items.map(item => document.getElementById(item.dataset.section));
  function highlightSection() {
    const nearEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = nearEnd ? sections.length - 1 :
      sections.filter(section => section.getBoundingClientRect().top <= header.offsetHeight + 48).length - 1;
    if (items[current]?.getAttribute('aria-current') === 'location') return;
    items.forEach(item => item.removeAttribute('aria-current'));
    items[current]?.setAttribute('aria-current', 'location');
  }
  highlightSection();
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
}

const demo = document.querySelector('#demo');
if (demo.showModal) {
  document.querySelectorAll('[data-demo]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      event.preventDefault();
      demo.querySelector('[role="status"]').textContent = '';
      demo.showModal();
    });
  });
}

const copy = demo.querySelector('[data-copy]');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = demo.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Select the address to copy it.';
    }
  });
}

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

// A stopped demo shows the original first frame instead of decoding the loop.
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const clips = document.querySelectorAll('.demo-clip');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const choices = new Map();
  let expanded;

  function setPlayback(clip, playing) {
    const toggle = clip.querySelector('.clip-toggle');
    const media = playing ? 'not all' : 'all';
    const poster = clip.querySelector('source');
    if (poster.media !== media) poster.media = media;
    clip.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', (playing ? 'Stop ' : 'Play ') + clip.dataset.name + ' demo');
    toggle.hidden = false;
  }

  function refreshDemos() {
    clips.forEach(clip => {
      const play = !document.hidden && (choices.get(clip) ?? !reducedMotion.matches);
      setPlayback(clip, play && !expanded && visible.has(clip));
      if (clip === expanded) setPlayback(lightbox.querySelector('.demo-clip'), play);
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      refreshDemos();
    });
    clips.forEach(clip => observer.observe(clip));
  } else {
    clips.forEach(clip => visible.add(clip));
  }
  reducedMotion.addEventListener('change', () => {
    choices.clear();
    refreshDemos();
  });
  document.addEventListener('visibilitychange', refreshDemos);

  clips.forEach(clip => {
    function togglePlayback() {
      choices.set(clip, !(choices.get(clip) ?? !reducedMotion.matches));
      refreshDemos();
    }
    clip.querySelector('.clip-toggle').addEventListener('click', togglePlayback);
    if (!lightbox.showModal) return;
    const link = clip.querySelector('.clip-open');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const preview = clip.cloneNode(true);
      preview.querySelector('.clip-open').remove();
      preview.querySelector('.clip-toggle').addEventListener('click', togglePlayback);
      preview.querySelector('img').loading = 'eager';
      lightbox.append(preview);
      expanded = clip;
      lightbox.setAttribute('aria-label', clip.dataset.name + ' demo');
      lightbox.querySelector('.full-size').href = link.href;
      refreshDemos();
      lightbox.showModal();
    });
  });
  lightbox.addEventListener('close', () => {
    lightbox.querySelector('.demo-clip').remove();
    expanded = null;
    refreshDemos();
  });
  refreshDemos();
}
