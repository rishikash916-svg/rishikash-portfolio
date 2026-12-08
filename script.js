/* Rishikash S portfolio scripts */

// Replace with your real email address. The contact form opens your mail app with the message filled in.
const CONTACT_EMAIL = "your.email@example.com";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Loader ---------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 300);
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Navigation ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the nav link for the section in view
const sections = document.querySelectorAll("main section[id]");
const navMap = new Map();
navLinks.querySelectorAll("a").forEach((a) => navMap.set(a.getAttribute("href").slice(1), a));

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
      const link = navMap.get(entry.target.id);
      if (link) link.classList.add("active");
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => activeObserver.observe(s));

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = prefersReducedMotion ? "0ms" : `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ---------- Card tilt on hover (desktop pointers only) ---------- */
if (window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------- Hero 3D scene (Three.js) ---------- */
(function initHero() {
  const canvas = document.getElementById("heroCanvas");
  const fallback = document.getElementById("heroFallback");

  function webglSupported() {
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) {
      return false;
    }
  }

  if (typeof THREE === "undefined" || !webglSupported()) {
    canvas.remove();
    fallback.hidden = false;
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 9;

  const group = new THREE.Group();
  scene.add(group);

  const accent = new THREE.Color(0x22d3ee);
  const violet = new THREE.Color(0x7c3aed);

  // Particles
  const count = window.innerWidth < 720 ? 180 : 320;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.04, transparent: true, opacity: 0.7 })
  );
  scene.add(particles);

  // Neural-style network: nodes with a few links
  const nodeCount = 14;
  const nodes = [];
  for (let i = 0; i < nodeCount; i++) {
    nodes.push(new THREE.Vector3(
      (Math.random() - 0.5) * 9,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 3
    ));
  }
  const linePts = [];
  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j > i && a.distanceTo(b) < 4.2) {
        linePts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    });
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));
  group.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.25 })));
  const nodeMat = new THREE.MeshBasicMaterial({ color: accent });
  const nodeGeo = new THREE.SphereGeometry(0.07, 10, 10);
  nodes.forEach((p) => {
    const m = new THREE.Mesh(nodeGeo, nodeMat);
    m.position.copy(p);
    group.add(m);
  });

  // Floating geometric shapes
  const shapes = [];
  const shapeDefs = [
    { geo: new THREE.IcosahedronGeometry(1.1, 0), pos: [3.6, 1.6, -1], color: violet },
    { geo: new THREE.OctahedronGeometry(0.8, 0), pos: [-3.8, -1.4, 0.5], color: accent },
    { geo: new THREE.TorusGeometry(0.8, 0.22, 10, 36), pos: [3.0, -2.2, 0.5], color: accent },
    { geo: new THREE.TetrahedronGeometry(0.7, 0), pos: [-2.8, 2.2, -0.5], color: violet },
  ];
  shapeDefs.forEach((def) => {
    const mesh = new THREE.Mesh(
      def.geo,
      new THREE.MeshBasicMaterial({ color: def.color, wireframe: true, transparent: true, opacity: 0.55 })
    );
    mesh.position.set(...def.pos);
    mesh.userData.speed = 0.2 + Math.random() * 0.3;
    group.add(mesh);
    shapes.push(mesh);
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  // Mouse parallax
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 2;
    target.y = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  // Pause rendering when the hero is off-screen to save battery and CPU
  let visible = true;
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }).observe(canvas);

  const clock = new THREE.Clock();

  function render() {
    requestAnimationFrame(render);
    if (!visible) return;

    const t = clock.getElapsedTime();
    current.x += (target.x - current.x) * 0.04;
    current.y += (target.y - current.y) * 0.04;

    group.rotation.y = current.x * 0.25 + (prefersReducedMotion ? 0 : Math.sin(t * 0.15) * 0.1);
    group.rotation.x = current.y * 0.15;
    camera.position.x = current.x * 0.6;
    camera.position.y = -current.y * 0.4;
    camera.lookAt(0, 0, 0);

    if (!prefersReducedMotion) {
      shapes.forEach((s) => {
        s.rotation.x += 0.002 * s.userData.speed * 10;
        s.rotation.y += 0.003 * s.userData.speed * 10;
      });
      particles.rotation.y = t * 0.02;
    }

    renderer.render(scene, camera);
  }

  if (prefersReducedMotion) {
    // Draw one still frame instead of animating
    renderer.render(scene, camera);
  } else {
    render();
  }
})();

/* ---------- Contact form ---------- */
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !message) {
    statusEl.textContent = "Please enter your name and a message.";
    statusEl.className = "form-status error";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    statusEl.textContent = "Please enter a valid email address.";
    statusEl.className = "form-status error";
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  statusEl.textContent = "Opening your email app. If nothing opens, email me directly at " + CONTACT_EMAIL + ".";
  statusEl.className = "form-status success";
  form.reset();
});

/* ---------- Placeholder links ---------- */
// Links marked with data-placeholder are not finished yet. Warn in the console so you remember to fill them in.
document.querySelectorAll("[data-placeholder]").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (el.getAttribute("href") === "#") {
      e.preventDefault();
      console.info("Placeholder: " + el.dataset.placeholder);
    }
  });
});
