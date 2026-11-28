const sections = Array.from(document.querySelectorAll('.writeup > .section'));
const contentsLinks = document.querySelectorAll('.sidebar a');
let updateScheduled = false;

function highlightCurrentSection() {
  const readingLine = Math.min(window.innerHeight * 0.3, 180);
  const currentSection = sections.reduce((current, section) => (
    section.getBoundingClientRect().top <= readingLine ? section : current
  ), sections[0]);

  for (const link of contentsLinks) {
    if (link.hash === `#${currentSection.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  updateScheduled = false;
}

function scheduleHighlight() {
  if (updateScheduled) return;
  window.requestAnimationFrame(highlightCurrentSection);
  updateScheduled = true;
}

window.addEventListener('scroll', scheduleHighlight, { passive: true });
window.addEventListener('resize', scheduleHighlight);
highlightCurrentSection();
