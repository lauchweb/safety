const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");

const navigation = [
  ["Home", "index.html"],
  ["Services", "services.html"],
  ["Industries", "industries.html"],
  ["Who We Protect", "who-we-protect.html"],
  ["Packages", "monthly-packages.html"],
  ["About", "about.html"],
  ["General Safety", "general-safety-information.html"],
  ["Contact", "contact.html"]
];

const currentPage =
  window.location.pathname.split("/").pop() || "index.html";

if (header) {
  header.innerHTML = `
    <header class="site-header">
      <div class="container nav-container">

        <a href="index.html" class="logo" aria-label="SAFETY home">
          SAFETY<span>.</span>
          <small>HEALTH · SAFETY · RISK MANAGEMENT</small>
        </a>

        <button
          class="menu-toggle"
          id="menu-toggle"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="main-navigation">
          ☰
        </button>

        <nav class="nav-links" id="main-navigation"
             aria-label="Main navigation">

          ${navigation.map(([name, url]) => `
            <a href="${url}"
               class="${currentPage === url ? "active" : ""}"
               ${currentPage === url ? 'aria-current="page"' : ""}>
               ${name.toUpperCase()}
            </a>
          `).join("")}

        </nav>
      </div>
    </header>
  `;

  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("main-navigation");

  toggle.addEventListener("click", () => {
    const opened = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
    toggle.setAttribute(
      "aria-label",
      opened ? "Close navigation menu" : "Open navigation menu"
    );
    toggle.textContent = opened ? "✕" : "☰";
  });
}

if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="container">

        <div class="footer-grid">

          <div>
            <a href="index.html" class="logo">
              SAFETY<span>.</span>
            </a>

            <p style="margin-top:20px">
              Health, Safety, Food Safety,
              Environmental Protection and
              Risk Management.
            </p>

            <p>Mauritius · Serving businesses across industries.</p>
          </div>

          <div>
            <h3>EXPLORE</h3>
            <div class="footer-links">
              ${navigation.slice(0, 6).map(([name, url]) =>
                `<a href="${url}">${name}</a>`
              ).join("")}
            </div>
          </div>

          <div>
            <h3>INFORMATION</h3>
            <div class="footer-links">
              <a href="general-safety-information.html">
                General Safety Information
              </a>
              <a href="services.html">Our Services</a>
              <a href="contact.html">Contact Us</a>
            </div>
          </div>

        </div>

        <div class="footer-bottom">
          © ${new Date().getFullYear()} SAFETY.mu.
          All rights reserved.
          Services are subject to applicable professional
          and statutory requirements.
        </div>

      </div>
    </footer>
  `;
}

/*
  CONTACT FORM

  This demonstration validates the enquiry locally.
  It does not transmit information.

  Connect a secure backend or form service before
  publishing the contact form.
*/

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = document.getElementById("form-status");

    status.textContent =
      "Your form is ready, but online submission has not yet been configured. Please contact the website administrator.";

    status.style.color = "#769b2c";
  });
}
