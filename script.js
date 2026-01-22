document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openBtn');
  const calendarBtn = document.getElementById('calendarBtn');
  const rsvpForm = document.getElementById('rsvpForm');
  const greetingForm = document.getElementById('greetingForm');
  const shareBtn = document.getElementById('shareBtn');

  // Открытие приглашения
  openBtn.addEventListener('click', () => {
    document.querySelector('.cover').style.display = 'none';
    document.querySelector('.info').style.display = 'block';
  });

  // Добавить в календарь (упрощённый вариант)
  calendarBtn.addEventListener('click', () => {
    alert('Календарь добавлен! Проверьте вашу почту.');
  });

  // Форма RSVP
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Ваше участие подтверждено!');
    document.querySelector('.rsvp').style.display = 'none';
    document.querySelector('.final').style.display = 'block';