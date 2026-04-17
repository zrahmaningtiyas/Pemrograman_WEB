const movies = [
  { title: 'Home Sweet Loan', genre: 'Drama', duration: '112 menit', poster: 'images/home-sweet-loan.jpg' },
  { title: 'Jumbo', genre: 'Animasi', duration: '104 menit', poster: 'images/jumbo.jpg' },
  { title: 'Miracle in Cell No. 7', genre: 'Drama', duration: '145 menit', poster: 'images/miracle-in-cell-no-7.jpg' },
  { title: 'Zootopia', genre: 'Animasi', duration: '108 menit', poster: 'images/zootopia.jpg' },
  { title: 'Petaka Gunung Gede', genre: 'Horor', duration: '98 menit', poster: 'images/petaka-gunung-gede.jpg' },
  { title: 'Sekawan Limo', genre: 'Horor Komedi', duration: '110 menit', poster: 'images/sekawan-limo.jpg' },
  { title: 'Jangan Buang Ibu', genre: 'Drama Keluarga', duration: '117 menit', poster: 'images/jangan-buang-ibu.jpg' },
  { title: 'Alas Roban', genre: 'Horor', duration: '101 menit', poster: 'images/alas-roban.jpg' },
  { title: 'Keadilan', genre: 'Action Thriller', duration: '120 menit', poster: 'images/keadilan.jpg' },
  { title: 'Jangan Seperti Bapak', genre: 'Drama', duration: '110 menit', poster: 'images/jangan-seperti-bapak.jpg' }
];

const studios = [
  { name: 'Studio 1', price: 35000 },
  { name: 'Studio 2', price: 40000 },
  { name: 'Studio Premiere', price: 55000 }
];

const times = [
  { value: '13:00', extra: 0 },
  { value: '16:30', extra: 5000 },
  { value: '19:45', extra: 10000 },
  { value: '21:30', extra: 12000 }
];

const dates = [
  { day: '07', month: 'Jun', label: 'RAB' },
  { day: '08', month: 'Jun', label: 'KAM' },
  { day: '09', month: 'Jun', label: 'JUM' },
  { day: '10', month: 'Jun', label: 'SAB' },
  { day: '11', month: 'Jun', label: 'MIN' },
  { day: '12', month: 'Jun', label: 'SEN' },
  { day: '13', month: 'Jun', label: 'SEL' }
];

const paymentList = ['E-Wallet', 'Transfer Bank', 'Kartu Debit/Kredit'];

let selectedMovie = movies[0];
let selectedStudio = studios[0];
let selectedTime = times[0];
let selectedDate = dates[0];
let selectedPayment = paymentList[0];
let selectedSeats = [];

const bookedSeats = ['A3', 'A4', 'B5', 'C2', 'C3', 'D7', 'E1', 'F6'];

const movieGrid = document.getElementById('movieGrid');
const studioChips = document.getElementById('studioChips');
const timeChips = document.getElementById('timeChips');
const dateScroll = document.getElementById('dateScroll');
const seatMap = document.getElementById('seatMap');
const paymentMethods = document.getElementById('paymentMethods');
const stepLabel = document.getElementById('stepLabel');

function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
}

function getSelectedDateText() {
  return `${selectedDate.day} ${selectedDate.month} ${selectedDate.label}`;
}

function goTo(screenId, step) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  const navMap = {
    'screen-home': 0,
    'screen-film': 1,
    'screen-studio': 2,
    'screen-seat': 3,
    'screen-checkout': 4
  };

  if (screenId in navMap) {
    document.querySelectorAll('.nav-btn')[navMap[screenId]].classList.add('active');
  }

  stepLabel.textContent = `Step ${step + 1} / 5`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateStudioScreen();
  updateSummary();
  updatePaymentDetail();
}

function renderMovies() {
  movieGrid.innerHTML = movies.map(movie => `
    <div class="card movie-card">
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="movie-body">
        <div class="movie-title">${movie.title}</div>
        <div class="movie-meta">${movie.genre} • ${movie.duration}</div>
        <button class="btn btn-primary btn-block" onclick="chooseMovie('${movie.title.replace(/'/g, "\\'")}')">Pilih Film</button>
      </div>
    </div>
  `).join('');
}

function renderDates() {
  dateScroll.innerHTML = dates.map(date => `
    <div class="date-card ${selectedDate.day === date.day ? 'active' : ''}" onclick="pickDate('${date.day}')">
      <small>${date.month}</small>
      <strong>${date.day}</strong>
      <span>${date.label}</span>
    </div>
  `).join('');
}

function pickDate(day) {
  selectedDate = dates.find(date => date.day === day);
  renderDates();
  updateSummary();
}

function chooseMovie(title) {
  selectedMovie = movies.find(movie => movie.title === title);
  updateStudioScreen();
  goTo('screen-studio', 2);
}

function updateStudioScreen() {
  document.getElementById('studioPoster').src = selectedMovie.poster;
  document.getElementById('studioMovieTitle').textContent = selectedMovie.title;
  document.getElementById('studioMovieMeta').textContent = `${selectedMovie.genre} • ${selectedMovie.duration}`;

  document.getElementById('ticketPoster').src = selectedMovie.poster;
  document.getElementById('ticketMovie').textContent = selectedMovie.title;

  studioChips.innerHTML = studios.map(studio => `
    <button class="chip ${selectedStudio.name === studio.name ? 'active' : ''}" onclick="pickStudio('${studio.name}')">${studio.name}</button>
  `).join('');

  timeChips.innerHTML = times.map(time => `
    <button class="chip ${selectedTime.value === time.value ? 'active' : ''}" onclick="pickTime('${time.value}')">${time.value}</button>
  `).join('');
}

function pickStudio(name) {
  selectedStudio = studios.find(studio => studio.name === name);
  updateStudioScreen();
  updateSummary();
}

function pickTime(value) {
  selectedTime = times.find(time => time.value === value);
  updateStudioScreen();
  updateSummary();
}

function renderSeats() {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  seatMap.innerHTML = '';

  rows.forEach(row => {
    for (let i = 1; i <= 8; i++) {
      const seatCode = `${row}${i}`;
      const seatBtn = document.createElement('button');
      seatBtn.className = 'seat';
      seatBtn.textContent = seatCode;

      if (bookedSeats.includes(seatCode)) {
        seatBtn.classList.add('booked');
        seatBtn.disabled = true;
      }

      if (selectedSeats.includes(seatCode)) {
        seatBtn.classList.add('selected');
      }

      seatBtn.addEventListener('click', () => toggleSeat(seatCode));
      seatMap.appendChild(seatBtn);
    }
  });
}

function toggleSeat(seatCode) {
  if (selectedSeats.includes(seatCode)) {
    selectedSeats = selectedSeats.filter(seat => seat !== seatCode);
  } else {
    selectedSeats.push(seatCode);
  }

  selectedSeats.sort();
  renderSeats();
  updateSummary();
}

function nextToCheckout() {
  if (!selectedSeats.length) {
    alert('Pilih minimal 1 kursi dulu ya.');
    return;
  }

  goTo('screen-checkout', 3);
}

function getPricePerSeat() {
  return selectedStudio.price + selectedTime.extra;
}

function updateSummary() {
  const price = getPricePerSeat();
  const total = price * selectedSeats.length;
  const selectedDateText = getSelectedDateText();

  document.getElementById('sumMovie').textContent = selectedMovie.title;
  document.getElementById('sumStudio').textContent = selectedStudio.name;
  document.getElementById('sumTime').textContent = selectedTime.value;
  document.getElementById('sumSeats').textContent = selectedSeats.length ? selectedSeats.join(', ') : '-';
  document.getElementById('sumPrice').textContent = formatRupiah(price);
  document.getElementById('sumDate').textContent = selectedDateText;
  document.getElementById('sumTotal').textContent = formatRupiah(total);

  document.getElementById('ticketStudio').textContent = selectedStudio.name;
  document.getElementById('ticketTime').textContent = selectedTime.value;
  document.getElementById('ticketSeats').textContent = selectedSeats.length ? selectedSeats.join(', ') : '-';
  document.getElementById('ticketPayment').textContent = selectedPayment;
  document.getElementById('ticketTotal').textContent = formatRupiah(total);
  document.getElementById('ticketDate').textContent = `Tanggal: ${selectedDateText}`;
  document.getElementById('ticketDateBox').textContent = selectedDateText;
}

function renderPayments() {
  paymentMethods.innerHTML = paymentList.map(method => `
    <button class="method ${selectedPayment === method ? 'active' : ''}" onclick="pickPayment('${method}')">${method}</button>
  `).join('');
}

function pickPayment(method) {
  selectedPayment = method;
  renderPayments();
  updateSummary();
  updatePaymentDetail();
}

function updatePaymentDetail() {
  const detail = document.getElementById('paymentDetail');

  if (selectedPayment === 'E-Wallet') {
    detail.innerHTML = `
      Metode: <strong>E-Wallet</strong><br>
      OVO / DANA / GoPay<br>
      Total pembayaran mengikuti ringkasan transaksi.
    `;
  } else if (selectedPayment === 'Transfer Bank') {
    detail.innerHTML = `
      Metode: <strong>Transfer Bank</strong><br>
      Virtual Account: 8808 1234 5678<br>
      Transfer sesuai total pembayaran.
    `;
  } else if (selectedPayment === 'Kartu Debit/Kredit') {
    detail.innerHTML = `
      Metode: <strong>Kartu Debit/Kredit</strong><br>
      Pembayaran diproses melalui gateway kartu.<br>
      Gunakan kartu yang masih aktif.
    `;
  }
}

function generateCode() {
  return 'CTX-' + Math.random().toString(36).slice(2, 8).toUpperCase();
}

function generateRealQR() {
  const qrBox = document.getElementById('realQr');
  qrBox.innerHTML = '';

  const qrData = `
BOOKING: ${document.getElementById('bookingCode').textContent}
FILM: ${selectedMovie.title}
STUDIO: ${selectedStudio.name}
JAM: ${selectedTime.value}
KURSI: ${selectedSeats.join(', ')}
TANGGAL: ${document.getElementById('ticketDateBox').textContent}
PEMBAYARAN: ${selectedPayment}
  `;

  new QRCode(qrBox, {
    text: qrData,
    width: 140,
    height: 140
  });
}

function payNow() {
  if (!selectedSeats.length) {
    alert('Pilih kursi terlebih dahulu.');
    goTo('screen-seat', 2);
    return;
  }

  document.getElementById('bookingCode').textContent = `BOOKING CODE: ${generateCode()}`;
  updateSummary();
  goTo('screen-ticket', 4);
  generateRealQR();
}

renderMovies();
renderDates();
updateStudioScreen();
renderSeats();
renderPayments();
updateSummary();
updatePaymentDetail();