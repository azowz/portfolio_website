document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navLinksItems = document.querySelectorAll('.nav-links a');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinksItems.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply fade-in to sections
  document.querySelectorAll('.feature-card, .project-card, .do-item, section h2').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  // Navbar blur effect on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(5, 5, 7, 0.95)';
    } else {
      navbar.style.background = 'rgba(5, 5, 7, 0.8)';
    }
  });

  // Typewriter Code Effect
  const terminalContent = document.getElementById('terminal-content');
  if (terminalContent) {
    const codeLines = [
      { text: 'class Engineer:', type: 'def' },
      { text: '  def __init__(self):', type: 'def' },
      { text: '    self.core = ["Python", "FastAPI", "SQL"]', type: 'var' },
      { text: '    self.ai = ["LangChain", "RAG", "LLMs"]', type: 'var' },
      { text: '    self.infra = ["Docker", "OCI", "Git"]', type: 'var' },
      { text: '', type: 'empty' },
      { text: '  def build_value(self):', type: 'def' },
      { text: '    return "Scalable, Autonomous Systems"', type: 'return' },
      { text: '', type: 'empty' },
      { text: '# Output: Deployment Ready', type: 'comment' }
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let currentLineElement = null;

    function typeCode() {
      if (lineIndex < codeLines.length) {
        if (!currentLineElement) {
          currentLineElement = document.createElement('div');
          currentLineElement.className = 'code-line';
          terminalContent.appendChild(currentLineElement);
        }

        const line = codeLines[lineIndex];

        if (charIndex < line.text.length) {
          // Syntax highlighting logic on the fly (simple version)
          let char = line.text[charIndex];

          // Append character
          currentLineElement.innerHTML += char;
          charIndex++;
          setTimeout(typeCode, 20 + Math.random() * 30); // Random typing speed
        } else {
          // Line finished
          // Add syntax highlighting class based on type
          if (line.type === 'comment') currentLineElement.classList.add('comment');

          // Simple syntax highlighting via regex replacement after line needs to be done carefully 
          // to avoiding breaking HTML tags if we added them.
          // Instead, we just typed plain text. Now let's colorize it.
          colorizeLine(currentLineElement, line.type);

          lineIndex++;
          charIndex = 0;
          currentLineElement = null;
          setTimeout(typeCode, 100); // 100ms pause between lines
        }
      } else {
        // Finished typing, add blinking cursor at the end
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        terminalContent.appendChild(cursor);
      }
    }

    // Add highlighting after typing
    function colorizeLine(element, type) {
      let html = element.innerHTML;
      if (type === 'comment') {
        html = `<span class="comment">${html}</span>`;
      } else {
        html = html.replace(/(class|def|return)/g, '<span class="keyword">$1</span>');
        html = html.replace(/(self)/g, '<span class="function">$1</span>');
        html = html.replace(/("[^"]*")/g, '<span class="string">$1</span>');
        // Function names
        html = html.replace(/(__init__|build_value)/g, '<span class="function">$1</span>');
      }
      element.innerHTML = html;
    }

    // Start typing when terminal is in view
    const terminalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          typeCode();
          terminalObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    terminalObserver.observe(terminalContent);
  }

  // Mouse Glow Effect for Project Cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- Theme Switcher ---
  const themeBtn = document.querySelector('.theme-toggle-btn');
  const themes = [null, 'light', 'green', 'blue', 'red']; // null is default dark
  let currentThemeIndex = 0;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    currentThemeIndex = themes.indexOf(savedTheme);
    if (currentThemeIndex === -1) currentThemeIndex = 0;
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentThemeIndex = (currentThemeIndex + 1) % themes.length;
      const newTheme = themes[currentThemeIndex];

      if (newTheme) {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.removeItem('theme');
      }
    });
  }

  // --- Language Switcher ---
  const langBtn = document.querySelector('.lang-toggle-btn');
  let currentLang = localStorage.getItem('language') || 'ar'; // Default to Arabic

  // Apply saved language on load
  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('language', currentLang);
      applyLanguage(currentLang);
    });
  }

  function applyLanguage(lang) {
    // Update all elements with data-en and data-ar attributes
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      const text = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
      if (text) {
        // For text nodes, update textContent or innerHTML based on element type
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = text;
        } else if (el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3') {
          // For headings with HTML content (like span.gradient-text), we need to preserve structure
          const hasGradient = el.querySelector('.gradient-text');
          if (hasGradient && lang === 'ar') {
            el.innerHTML = 'أبني <span class="gradient-text">أنظمة ذكاء اصطناعي ذاتية</span> لحل المشاكل المعقدة.';
          } else if (hasGradient && lang === 'en') {
            el.innerHTML = 'I Engineer <span class="gradient-text">Autonomous AI Agents</span> That Solve Complex Problems.';
          } else {
            el.textContent = text;
          }
        } else {
          el.textContent = text;
        }
      }
    });

    // Update document direction for RTL/LTR
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }

  // --- Neural Network Canvas Animation ---
  const canvas = document.getElementById('neuro-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 60;
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: null, y: null };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('resize', resize);

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        if (mouse.x != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseDistance - distance) / mouseDistance;
            const direction = -1; // -1 = repel, 1 = attract. Let's repel slightly to open path, or attract?
            // User asked for "Background interactive with cursor". 
            // A gentle attraction usually looks better for "connecting".
            // Let's do attraction but very subtle.
            const attraction = 0.05;
            this.vx += forceDirectionX * force * attraction;
            this.vy += forceDirectionY * force * attraction;
          }
        }
      }

      draw() {
        // Get color from CSS variable for consistency
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
      const rgb = hexToRgb(accentColor) || { r: 124, g: 58, b: 237 }; // Default fallback

      particles.forEach((p, index) => {
        p.update();
        p.draw();

        // Connect particles
        for (let j = index; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${1 - distance / connectionDistance})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse
        if (mouse.x != null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouseDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${1 - distance / mouseDistance})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    }

    // Helper to convert hex to rgb for opacity handling
    function hexToRgb(hex) {
      if (!hex) return null;
      // Handle #RRGGBB
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;
    }

    resize();
    animate();
  }
});
