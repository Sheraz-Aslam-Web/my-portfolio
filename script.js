const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(section => observer.observe(section));

(function () {
  const EMAILJS_PUBLIC_KEY = "V9jnKZE8_BxaDrfxI";
  const EMAILJS_SERVICE_ID = "service_hnfpf29";
  const EMAILJS_TEMPLATE_ID = "template_cl5l1fe";

  const openBtn = document.getElementById("openInquiryBtn");
  const closeBtn = document.getElementById("closeInquiryBtn");
  const backdrop = document.getElementById("inquiryBackdrop");
  const form = document.getElementById("inquiryForm");
  const submitBtn = document.getElementById("submitInquiryBtn");

  const statusNotif = document.getElementById("statusNotification");
  const statusIcon = document.getElementById("statusNotifIcon");
  const statusTitle = document.getElementById("statusNotifTitle");
  const statusDesc = document.getElementById("statusNotifDesc");

  let notifTimer = null;

  function openModal() {
    if (!backdrop) return;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    const nameInput = document.getElementById("senderName");
    if (nameInput) nameInput.focus();
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function showNotification(title, desc, isError = false) {
    if (!statusNotif) return;
    statusTitle.textContent = title;
    statusDesc.textContent = desc;
    statusIcon.textContent = isError ? "!" : "✓";
    statusNotif.classList.toggle("error", isError);
    statusNotif.classList.add("show");

    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => {
      statusNotif.classList.remove("show");
    }, 5500);
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop && backdrop.classList.contains("open")) {
      closeModal();
    }
  });

  if (typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (typeof emailjs === "undefined") {
        showNotification("Not Sent", "Email service load nahi hui. Page refresh karein.", true);
        return;
      }

      const formData = new FormData(form);
      const templateParams = {
        name: formData.get("name"),
        email: formData.get("email"),
        mobile: formData.get("mobile"),
        country: formData.get("country"),
        company: (formData.get("company") || "").toString().trim() || "Individual / Not Specified",
        title: formData.get("title"),
        description: formData.get("description")
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <span>⏳</span>';
      }

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        form.reset();
        closeModal();
        showNotification(
          "Message Sent!",
          "Your message has been sent. Check your inbox."
        );
      } catch (err) {
        console.error("Email send error:", err);
        const reason = err?.text || err?.message || "Check the network or keys.";
        showNotification("Not Sent", reason, true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Message <span>→</span>';
        }
      }
    });
  }
})();