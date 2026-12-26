const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    menuItems.forEach((item) => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach((header) => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isOpen = item.classList.toggle('open');
    header.setAttribute('aria-expanded', String(isOpen));
    const icon = header.querySelector('.accordion-icon');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });
});

const reservationForm = document.getElementById('reservationForm');

if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const date = document.getElementById('date').value;
    const guests = Number(document.getElementById('guests').value);

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const dateError = document.getElementById('dateError');
    const guestsError = document.getElementById('guestsError');
    const formSuccess = document.getElementById('formSuccess');

    nameError.textContent = '';
    emailError.textContent = '';
    dateError.textContent = '';
    guestsError.textContent = '';
    formSuccess.textContent = '';

    let isValid = true;

    if (fullName.length < 2) {
      nameError.textContent = 'Please enter your full name.';
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!date) {
      dateError.textContent = 'Please choose a reservation date.';
      isValid = false;
    }

    if (!guests || guests < 1 || guests > 12) {
      guestsError.textContent = 'Please enter a number of guests between 1 and 12.';
      isValid = false;
    }

    if (isValid) {
      formSuccess.textContent = `Thank you, ${fullName}! Your table for ${guests} on ${date} has been reserved.`;
      reservationForm.reset();
    }
  });
}