const journey = document.querySelector('.flow-journey');
const svg = journey.querySelector('.flow-path');
const paths = [...svg.querySelectorAll('path')];
const stages = [...journey.querySelectorAll('.flow-stage')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let total = 0;
let frame = 0;
let samples = [];

function drawPath() {
  const bounds = journey.getBoundingClientRect();
  const desktop = matchMedia('(min-width: 761px)').matches;
  const spine = desktop ? bounds.width / 2 : 8;
  let d = 'M ' + spine + ' 0';

  for (const stage of stages) {
    const rect = stage.querySelector('.flow-image').getBoundingClientRect();
    const top = rect.top - bounds.top - 12;
    const bottom = rect.bottom - bounds.top + 12;
    const left = rect.left - bounds.left - 12;
    const right = rect.right - bounds.left + 12;
    const outside = desktop && rect.right - bounds.left < spine ? left : right;
    const direction = outside > spine ? 1 : -1;
    const radius = Math.min(18, Math.abs(outside - spine) / 3);
    const inner = outside - radius * direction;

    d += ' V ' + (top - radius)
      + ' Q ' + spine + ' ' + top + ' ' + (spine + direction * radius) + ' ' + top
      + ' H ' + inner
      + ' Q ' + outside + ' ' + top + ' ' + outside + ' ' + (top + radius)
      + ' V ' + (bottom - radius)
      + ' Q ' + outside + ' ' + bottom + ' ' + inner + ' ' + bottom
      + ' H ' + (spine + direction * radius)
      + ' Q ' + spine + ' ' + bottom + ' ' + spine + ' ' + (bottom + radius);
  }
  d += ' V ' + bounds.height;
  svg.setAttribute('viewBox', '0 0 ' + bounds.width + ' ' + bounds.height);
  paths.forEach(path => path.setAttribute('d', d));
  total = paths[0].getTotalLength();
  // Cache arc lengths against vertical positions, including horizontal image wraps.
  samples = Array.from({ length: 601 }, (_, index) => {
    const length = total * index / 600;
    return { length, y: paths[0].getPointAtLength(length).y };
  });
  paths[1].style.strokeDasharray = total + ' ' + total;
  const pulseLength = Math.min(180, total / 15);
  paths[2].style.strokeDasharray = pulseLength + ' ' + (total + pulseLength);
  updateScroll();
}

function updateScroll() {
  frame = 0;
  if (!total) return;
  const bounds = journey.getBoundingClientRect();
  const focus = Math.max(0, Math.min(bounds.height, innerHeight * .62 - bounds.top));
  // Locate the light at the reader's viewport, rather than on a fixed timer.
  let low = 0;
  let high = samples.length - 1;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (samples[middle].y < focus) low = middle + 1;
    else high = middle;
  }
  const after = samples[low];
  const before = samples[Math.max(0, low - 1)];
  const fraction = after.y === before.y ? 1 : (focus - before.y) / (after.y - before.y);
  const length = before.length + (after.length - before.length) * Math.max(0, Math.min(1, fraction));
  paths[1].style.strokeDashoffset = String(total - length);
  const pulseLength = Math.min(180, total / 15);
  paths[2].style.strokeDashoffset = String(pulseLength - length);
  paths[2].style.opacity = length > 0 && length < total ? '1' : '0';
}

function scheduleScroll() {
  if (!frame) frame = requestAnimationFrame(updateScroll);
}
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', drawPath);

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-active');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: .25 });
stages.forEach(stage => observer.observe(stage));
const resize = new ResizeObserver(drawPath);
resize.observe(journey);
reducedMotion.addEventListener('change', drawPath);
drawPath();
