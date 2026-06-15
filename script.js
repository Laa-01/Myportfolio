// ================================
// PORTFOLIO — script.js
// Vanshika | Frontend Dev & Designer
// ================================

// ================================
// 1. FILTER BUTTONS (Projects section)
// ================================
// When a filter button is clicked (All / Design / React / WordPress),
// remove "active" from all buttons, then add "active" to the one clicked.

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from ALL filter buttons first
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));

    // Add active class only to the button that was clicked
    btn.classList.add('active');
  });
});


// ================================
// 2. SKILL BAR ANIMATION (Skills section)
// ================================
// IntersectionObserver watches the skills grid.
// When it scrolls into view, it triggers the CSS transition
// on each skill bar fill (the width animates via CSS transition: width 1s ease).

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Re-assign the width to itself to trigger the CSS transition
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.style.width;
      });
    }
  });
}, { threshold: 0.3 }); // fires when 30% of the element is visible

// Observe every skills grid on the page
document.querySelectorAll('.skills-grid').forEach(el => observer.observe(el));
