/* =========================================================
   form.js — Contact Form Validation
   ========================================================= */

(function () {
  'use strict';

  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const submitBtn  = form.querySelector('.form-submit');
  const successMsg = document.getElementById('form-success');

  function showError(input, msg) {
    input.style.borderColor = 'rgba(239,68,68,0.7)';
    let err = input.parentElement.querySelector('.form-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'form-error';
      err.style.cssText = 'color:#F87171;font-size:0.78rem;margin-top:6px;';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
  }

  function clearError(input) {
    input.style.borderColor = '';
    const err = input.parentElement.querySelector('.form-error');
    if (err) err.remove();
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name    = form.querySelector('#name');
    const phone   = form.querySelector('#phone');
    const event   = form.querySelector('#event-type');
    const message = form.querySelector('#message');

    /* Validate name */
    if (!name.value.trim() || name.value.trim().length < 2) {
      showError(name, 'Please enter your full name.'); valid = false;
    } else clearError(name);

    /* Validate phone */
    const phoneVal = phone.value.trim().replace(/\s/g, '');
    if (!phoneVal || phoneVal.length < 10) {
      showError(phone, 'Please enter a valid phone number.'); valid = false;
    } else clearError(phone);

    /* Validate event type */
    if (!event.value) {
      showError(event, 'Please select an event type.'); valid = false;
    } else clearError(event);

    if (!valid) return;

    /* Simulate submission */
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) successMsg.style.display = 'block';
    }, 1200);
  });

  /* Live clear errors */
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => clearError(el));
  });

})();
