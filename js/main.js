const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


const backToTop = document.getElementById('back-to-top');
const sections = document.querySelectorAll('main section');
const menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  menuLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


document.getElementById('year').textContent = new Date().getFullYear();

// ===== TOAST =====
const toast = document.getElementById('toast');
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2500);
}

// program image name, e.g. 'Shred 8' -> 'shred-8' (image: images/programs/shred-8.jpg)
function imageName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function formatPrice(n) {
  return n.toLocaleString('en-US') + ' RSD';
}

// ===== PROGRAM FILTERS =====
const searchInput = document.getElementById('search');
const levelSelect = document.getElementById('filter-level');
const goalSelect = document.getElementById('filter-goal');
const sortSelect = document.getElementById('sort');
const priceRange = document.getElementById('max-price');
const programsList = document.getElementById('programs-list');


const levels = ['Beginner', 'Intermediate', 'Advanced'];
levels.forEach(level => {
  levelSelect.innerHTML += '<option value="' + level + '">' + level + '</option>';
});

const goals = [];
programs.forEach(p => {
  if (!goals.includes(p.goal)) {
    goals.push(p.goal);
  }
});
goals.sort();
goals.forEach(goal => {
  goalSelect.innerHTML += '<option value="' + goal + '">' + goal + '</option>';
});


const perPage = 6;
let currentPage = 1;
let lastFilters = '';

function showPrograms() {
  const search = searchInput.value.trim().toLowerCase();
  const level = levelSelect.value;
  const goal = goalSelect.value;
  const maxPrice = Number(priceRange.value);
  const sort = sortSelect.value;

  let list = programs.filter(p => {
    return p.name.toLowerCase().includes(search) &&
      (level === '' || p.level === level) &&
      (goal === '' || p.goal === goal) &&
      p.price <= maxPrice;
  });

  if (sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === 'name') {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'weeks') {
    list.sort((a, b) => a.weeks - b.weeks);
  }


  const filtersKey = [search, level, goal, maxPrice, sort].join('|');
  if (filtersKey !== lastFilters) {
    currentPage = 1;
    lastFilters = filtersKey;
  }

  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }
  const pageList = list.slice((currentPage - 1) * perPage, currentPage * perPage);

  if (list.length === 0) {
    programsList.innerHTML = '<div class="no-results">No program matches the selected filters.</div>';
  } else {
    programsList.innerHTML = pageList.map(p => `
      <article class="program">
        <div class="program-top">
          <i class="fa-solid ${p.icon}"></i>
          <img class="program-img" src="images/programs/${imageName(p.name)}.jpg" alt="${p.name}" loading="lazy" onerror="this.remove()">
        </div>
        <div class="program-body">
          <h3>${p.name}</h3>
          <div class="tags">
            <span class="tag">${p.level}</span>
            <span class="tag">${p.goal}</span>
            <span class="tag">${p.weeks} weeks</span>
            <span class="tag">${p.perWeek}x per week</span>
          </div>
          <p>${p.desc}</p>
          <div class="program-bottom">
            <span class="price">${formatPrice(p.price)}</span>
            <button class="btn btn-small add-btn" data-id="${p.id}">Add to cart</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('result-count').textContent = 'Programs found: ' + list.length + ' of ' + programs.length;

  document.getElementById('page-info').textContent = 'Page ' + currentPage + ' of ' + totalPages;
  document.getElementById('prev-page').disabled = currentPage === 1;
  document.getElementById('next-page').disabled = currentPage === totalPages;
  document.getElementById('pager').style.display = totalPages === 1 ? 'none' : 'flex';
}

document.getElementById('prev-page').addEventListener('click', () => {
  currentPage--;
  showPrograms();
  document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('next-page').addEventListener('click', () => {
  currentPage++;
  showPrograms();
  document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
});

searchInput.addEventListener('input', showPrograms);
levelSelect.addEventListener('change', showPrograms);
goalSelect.addEventListener('change', showPrograms);
sortSelect.addEventListener('change', showPrograms);
priceRange.addEventListener('input', () => {
  document.getElementById('max-price-label').textContent = Number(priceRange.value).toLocaleString('en-US');
  showPrograms();
});

document.getElementById('reset-filters').addEventListener('click', () => {
  searchInput.value = '';
  levelSelect.value = '';
  goalSelect.value = '';
  sortSelect.value = '';
  priceRange.value = 10000;
  document.getElementById('max-price-label').textContent = '10,000';
  showPrograms();
});


programsList.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-btn')) {
    addToCart(Number(e.target.dataset.id));
  }
});

showPrograms();

let cart = JSON.parse(localStorage.getItem('ironpulse-cart') || '[]');
let discount = 0;

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    if (item.qty >= 5) {
      showToast('Maximum 5 of the same program.');
      return;
    }
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  const program = programs.find(p => p.id === id);
  showToast('Added to cart: ' + program.name);
  showCart();
}

function showCart() {
  const cartItems = document.getElementById('cart-items');
  let subtotal = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty. Add a program from the "Training programs" section.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => {
      const p = programs.find(prog => prog.id === item.id);
      subtotal += p.price * item.qty;
      count += item.qty;
      return `
        <div class="cart-item">
          <div>
            <strong>${p.name}</strong>
            <small>${p.level} | ${p.weeks} weeks | ${formatPrice(p.price)}</small>
          </div>
          <div class="qty">
            <button data-action="minus" data-id="${p.id}">-</button>
            <span>${item.qty}</span>
            <button data-action="plus" data-id="${p.id}">+</button>
            <strong>${formatPrice(p.price * item.qty)}</strong>
            <button class="remove-btn" data-action="remove" data-id="${p.id}" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `;
    }).join('');
  }

  const discountAmount = subtotal * discount / 100;
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-discount').textContent = '-' + formatPrice(discountAmount);
  document.getElementById('cart-total').textContent = formatPrice(subtotal - discountAmount);
  document.getElementById('cart-count').textContent = count;

  localStorage.setItem('ironpulse-cart', JSON.stringify(cart));
}

document.getElementById('cart-items').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find(i => i.id === id);

  if (action === 'plus' && item.qty < 5) {
    item.qty++;
  } else if (action === 'minus') {
    item.qty--;
    if (item.qty === 0) {
      cart = cart.filter(i => i.id !== id);
    }
  } else if (action === 'remove') {
    cart = cart.filter(i => i.id !== id);
  }
  showCart();
});

document.getElementById('promo-btn').addEventListener('click', () => {
  const code = document.getElementById('promo-code').value.trim().toUpperCase();
  const error = document.getElementById('promo-error');
  const promoRegex = /^[A-Z]{3,9}\d{2}$/;

  if (!promoRegex.test(code)) {
    error.style.color = '#d93a4c';
    error.textContent = 'The code must be letters followed by two digits, e.g. FIT10.';
  } else if (!promoCodes[code]) {
    error.style.color = '#d93a4c';
    error.textContent = 'This promo code does not exist.';
    discount = 0;
  } else {
    discount = promoCodes[code];
    error.style.color = '#2fa866';
    error.textContent = 'Code applied, ' + discount + '% off.';
  }
  showCart();
});

document.getElementById('clear-cart').addEventListener('click', () => {
  cart = [];
  discount = 0;
  document.getElementById('promo-code').value = '';
  document.getElementById('promo-error').textContent = '';
  showCart();
});

showCart();


const trainersList = document.getElementById('trainers-list');

trainers.forEach(t => {
  const card = document.createElement('div');
  card.className = 'trainer';

  const initials = t.name.split(' ')[0][0] + t.name.split(' ')[1][0];
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = initials;

  // trainer photo: images/trainers/marko.jpg (if missing, the initials stay)
  const photo = document.createElement('img');
  photo.src = 'images/trainers/' + t.name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') + '.jpg';
  photo.alt = t.name;
  photo.onerror = function () { photo.remove(); };
  avatar.appendChild(photo);

  const name = document.createElement('h3');
  name.textContent = t.name;
  const role = document.createElement('small');
  role.textContent = t.role + ', ' + t.years + ' years of experience';
  const desc = document.createElement('p');
  desc.textContent = t.desc;

  card.appendChild(avatar);
  card.appendChild(name);
  card.appendChild(role);
  card.appendChild(desc);
  trainersList.appendChild(card);
});


const reviewsList = document.getElementById('reviews-list');

reviewsList.innerHTML = reviews.map(r => `
  <div class="review">
    <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
    <p>${r.text}</p>
    <strong>${r.name}</strong>
  </div>
`).join('');


const faqList = document.getElementById('faq-list');

faq.forEach(item => {
  const box = document.createElement('div');
  box.className = 'faq-item';

  const question = document.createElement('button');
  question.className = 'faq-question';
  question.textContent = item.q;

  const answer = document.createElement('div');
  answer.className = 'faq-answer';
  answer.textContent = item.a;

  question.addEventListener('click', () => {
    box.classList.toggle('open');
  });

  box.appendChild(question);
  box.appendChild(answer);
  faqList.appendChild(box);
});


const form = document.getElementById('signup-form');
const fullName = document.getElementById('full-name');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const startDate = document.getElementById('start-date');
const programSelect = document.getElementById('program-select');
const note = document.getElementById('note');
const agree = document.getElementById('agree');
const formMessage = document.getElementById('form-message');


const nameRegex = /^[A-ZŠĐČĆŽ][a-zšđčćž]+(?:[-\s][A-ZŠĐČĆŽ][a-zšđčćž]+)+$/;
const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/i;
const phoneRegex = /^(?:\+381|0)6\d[\s\/-]?\d{3}[\s-]?\d{3,4}$/;
const noteRegex = /^[\p{L}\d\s.,!?()'"\-:;]*$/u;

programs.forEach(p => {
  programSelect.innerHTML += '<option value="' + p.id + '">' + p.name + ' (' + p.level + ', ' + formatPrice(p.price) + ')</option>';
});


const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const todayText = today.getFullYear() + '-' + month + '-' + day;
startDate.min = todayText;

note.addEventListener('input', () => {
  document.getElementById('note-count').textContent = note.value.length + '/200';
});

function setError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  if (input) {
    input.classList.toggle('invalid', message !== '');
    input.classList.toggle('valid', message === '' && input.value !== '');
  }
  return message === '';
}

function checkName() {
  const value = fullName.value.trim();
  if (value === '') return setError(fullName, 'error-name', 'Enter your first and last name.');
  if (!nameRegex.test(value)) return setError(fullName, 'error-name', 'First and last name must start with a capital letter, e.g. Marko Markovic.');
  return setError(fullName, 'error-name', '');
}

function checkEmail() {
  const value = email.value.trim();
  if (value === '') return setError(email, 'error-email', 'Enter your email address.');
  if (!emailRegex.test(value)) return setError(email, 'error-email', 'Email is not in a valid format, e.g. name@example.com.');
  return setError(email, 'error-email', '');
}

function checkPhone() {
  const value = phone.value.trim();
  if (value === '') return setError(phone, 'error-phone', 'Enter your phone number.');
  if (!phoneRegex.test(value)) return setError(phone, 'error-phone', 'Format: 064 123 4567 or +381 64 123 4567.');
  return setError(phone, 'error-phone', '');
}

function checkDate() {
  if (startDate.value === '') return setError(startDate, 'error-date', 'Choose a start date.');
  if (startDate.value < todayText) return setError(startDate, 'error-date', 'The date cannot be in the past.');
  return setError(startDate, 'error-date', '');
}

function checkProgram() {
  if (programSelect.value === '') return setError(programSelect, 'error-program', 'Choose a program.');
  return setError(programSelect, 'error-program', '');
}

function checkTime() {
  const chosen = document.querySelector('input[name="time"]:checked');
  if (!chosen) return setError(null, 'error-time', 'Choose a workout time.');
  return setError(null, 'error-time', '');
}

function checkNote() {
  if (!noteRegex.test(note.value)) return setError(note, 'error-note', 'The note contains characters that are not allowed.');
  return setError(note, 'error-note', '');
}

function checkAgree() {
  if (!agree.checked) return setError(null, 'error-agree', 'You must accept the gym rules.');
  return setError(null, 'error-agree', '');
}


fullName.addEventListener('blur', checkName);
email.addEventListener('blur', checkEmail);
phone.addEventListener('blur', checkPhone);
startDate.addEventListener('change', checkDate);
programSelect.addEventListener('change', checkProgram);
note.addEventListener('blur', checkNote);
agree.addEventListener('change', checkAgree);
document.querySelectorAll('input[name="time"]').forEach(radio => {
  radio.addEventListener('change', checkTime);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMessage.className = '';
  formMessage.innerHTML = '';

  const results = [checkName(), checkEmail(), checkPhone(), checkDate(), checkProgram(), checkTime(), checkNote(), checkAgree()];

  if (results.includes(false)) {
    formMessage.className = 'form-message fail';
    formMessage.textContent = 'The form contains errors. Fix the marked fields and try again.';
    return;
  }

  const program = programs.find(p => p.id === Number(programSelect.value));
  const time = document.querySelector('input[name="time"]:checked').value;
  const extras = [];
  document.querySelectorAll('input[name="extras"]:checked').forEach(c => extras.push(c.value));
  const date = new Date(startDate.value).toLocaleDateString('en-GB');

  formMessage.className = 'form-message success';
  formMessage.innerHTML = `
    <strong>Application received</strong><br>
    ${fullName.value.trim()}, you are signed up for "${program.name}" starting ${date} (${time})<br>
    Extras: ${extras.length > 0 ? extras.join(', ') : 'none selected'}<br>
    We will send a confirmation to ${email.value.trim().replace(/</g, '&lt;')}.
  `;

  form.reset();
  document.getElementById('note-count').textContent = '0/200';
  form.querySelectorAll('.valid, .invalid').forEach(el => el.classList.remove('valid', 'invalid'));
});
