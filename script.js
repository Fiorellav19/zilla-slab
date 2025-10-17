const timelineItems = document.querySelectorAll('.timeline-item');

function checkTimeline() {
  const triggerBottom = window.innerHeight * 0.85;

  timelineItems.forEach(item => {
    const boxTop = item.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      item.classList.add('show');
    }
  });
}

window.addEventListener('scroll', checkTimeline);
window.addEventListener('load', checkTimeline);
