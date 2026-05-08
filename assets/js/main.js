/* ===== MAIN JS ===== */
document.addEventListener('DOMContentLoaded', () => {

  /* --- Loader --- */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 700);
    });
    // Fallback
    setTimeout(() => loader.classList.add('hidden'), 2000);
  }

  /* --- Navbar scroll class --- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* --- Active nav link --- */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });

  /* --- Scroll to top button --- */
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --- Intersection observer for fade-up --- */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(el => io.observe(el));
  }

  /* --- Skill bar animation --- */
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (bars.length) {
    const barObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width;
          barObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(b => barObserver.observe(b));
  }

  /* --- Typing effect --- */
  const typingEl = document.getElementById('typing-text');
  if (typingEl) {
    const phrases = [
      'AI/ML Engineer',
      'Python Developer',
      'IoT Enthusiast',
      'BCA Final Year Student'
    ];
    let pi = 0, ci = 0, deleting = false;
    function type() {
      const phrase = phrases[pi];
      typingEl.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);
      if (!deleting && ci > phrase.length) { deleting = true; setTimeout(type, 1400); return; }
      if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; }
      setTimeout(type, deleting ? 50 : 85);
    }
    setTimeout(type, 800);
  }

  /* --- Counter animation (stats) --- */
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let count = 0;
        const step = target / 60;
        const t = setInterval(() => {
          count += step;
          el.textContent = Math.min(Math.round(count), target);
          if (count >= target) clearInterval(t);
        }, 20);
        io.unobserve(el);
      }
    }, { threshold: 0.5 });
    io.observe(el);
  });

  /* --- Particles canvas (hero) --- */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 55;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * 1200,
        y: Math.random() * 800,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        a: Math.random() * 0.5 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56,189,248,${p.a})`;
        ctx.fill();
      });
      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${0.08 * (1 - dist/120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* --- Contact form validation --- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      ['name','email','message'].forEach(field => {
        const input = form.querySelector(`#cf-${field}`);
        const err = form.querySelector(`#err-${field}`);
        if (!input.value.trim()) {
          err.classList.add('show');
          input.style.borderColor = '#f87171';
          valid = false;
        } else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          err.textContent = 'Please enter a valid email.';
          err.classList.add('show');
          input.style.borderColor = '#f87171';
          valid = false;
        } else {
          err.classList.remove('show');
          input.style.borderColor = '';
        }
      });

      if (valid) {
        const btn = form.querySelector('#submitBtn');
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
        setTimeout(() => {
          btn.textContent = 'Send Message';
          btn.style.background = '';
          form.reset();
        }, 3000);
      }
    });

    // Clear error on input
    form.querySelectorAll('.form-control-custom').forEach(input => {
      input.addEventListener('input', () => {
        const errId = 'err-' + input.id.replace('cf-', '');
        const err = document.getElementById(errId);
        if (err) err.classList.remove('show');
        input.style.borderColor = '';
      });
    });
  }

  /* --- Project filter --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        document.querySelectorAll('.project-item').forEach(item => {
          const show = cat === 'all' || item.dataset.category === cat;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

});
