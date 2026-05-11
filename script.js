
    // Custom cursor
    const cur = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');
    document.addEventListener('mousemove', e => {
      cur.style.left = e.clientX + 'px';
      cur.style.top  = e.clientY + 'px';
      setTimeout(() => {
        ring.style.left = e.clientX + 'px';
        ring.style.top  = e.clientY + 'px';
      }, 80);
    });
    document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cur.style.width = '20px'; cur.style.height = '20px';
        ring.style.width = '56px'; ring.style.height = '56px';
      });
      el.addEventListener('mouseleave', () => {
        cur.style.width = '12px'; cur.style.height = '12px';
        ring.style.width = '36px'; ring.style.height = '36px';
      });
    });

    // Intersection Observer for reveals
    const revealEls = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          // also trigger skill bars
          if (e.target.classList.contains('skill-card')) {
            e.target.classList.add('visible');
          }
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => obs.observe(el));

    // Skill bars
    const skillObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.skill-card').forEach(el => skillObs.observe(el));

    // Contact form
    function sendMsg() {
      const n = document.getElementById('fname').value.trim();
      const em = document.getElementById('femail').value.trim();
      const msg = document.getElementById('fmsg').value.trim();
      if (!n || !em || !msg) {
        alert('Please fill in all fields.');
        return;
      }
      const toast = document.getElementById('toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
      document.getElementById('fname').value = '';
      document.getElementById('femail').value = '';
      document.getElementById('fmsg').value = '';
    }

    // Smooth nav hide on scroll
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('nav');
      const y = window.scrollY;
      nav.style.opacity = y > lastY && y > 100 ? '0.6' : '1';
      lastY = y;
    });

    // 3D tilt on about card
    const card3d = document.querySelector('.about-card-3d');
    if (card3d) {
      card3d.parentElement.addEventListener('mousemove', e => {
        const r = card3d.parentElement.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card3d.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 14}deg)`;
      });
      card3d.parentElement.addEventListener('mouseleave', () => {
        card3d.style.transform = '';
      });
    }

    // Parallax orbs on hero scroll
    window.addEventListener('scroll', () => {
      const s = window.scrollY;
      document.querySelectorAll('.orb').forEach((o, i) => {
        o.style.transform = `translateY(${s * (0.15 + i * 0.08)}px)`;
      });
    });
  