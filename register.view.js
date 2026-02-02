import {register} from '../services/auth.services.js';

export const renderRegister = (container) => {
    container.innerHTML = `
    <h2>Register</h2>

    <form id="register-form">
      <input type="email" id="email" placeholder="Email" required />
      <input type="password" id="password" placeholder="Password" required />
      <button type="submit">Register</button>
    </form>

    <p id="error"></p>
    <p>
      Already have an account?
      <a href="#/login">Login</a>
    </p>
    `;

    const form = document.getElementById('register-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').ariaValueMax.trim();
        const password = document.getElementById('password').value.trim();

        try {
            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters');
            }

            await register({
                email,
                password,
                role: 'visitor'
            });

            window.location.hash = '#/login';

        } catch (error) {
            document.getElementById('error').textContent = error.message;
        }
    })
}

