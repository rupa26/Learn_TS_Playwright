const loginForm = document.querySelector('#loginForm');
const passwordInput = document.querySelector('#password');
const togglePassword = document.querySelector('#togglePassword');
const statusMessage = document.querySelector('#statusMessage');

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = document.querySelector('#username').value.trim();
  const remember = document.querySelector('#remember').checked;

  statusMessage.textContent = `Welcome, ${username}!${remember ? ' We will remember you.' : ''}`;
});

togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePassword.textContent = isPassword ? 'Hide' : 'Show';
  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

document.querySelector('#signUpButton').addEventListener('click', () => {
  statusMessage.textContent = 'Sign-up page would open here.';
});

document.querySelector('#forgotLink').addEventListener('click', (event) => {
  event.preventDefault();
  statusMessage.textContent = 'Password recovery would open here.';
});
