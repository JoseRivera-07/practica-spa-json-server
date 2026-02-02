import { login } from '../services/auth.services.js'
import { saveUserToStorage } from '../utils/storage.js'

export const renderLogin = (container) => {
    container.innerHTML = `
        <h2>Login</h2>

        <form id="login-form">
            <input type="email" id="email" placeholder="Email" required />
            <input type="password" id="password" placeholder="Password" required />
            <button type="submit">Login</button>
        </form>

        <p id="error"></p>
    `

    const form = document.getElementById('login-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        try {
            const user = await login(email, password);
            
            if (!user) {
                throw new Error("Invalid credentials");
            }

            saveUserToStorage({ // Only non-sensitive session data is stored in localStorage.
                id: user.id,
                email: user.email,
                role: user.role
            });

            window.location.hash = '#/profile';

        } catch (error) {
            document.getElementById('error').textContent = error.mesage;
        }
    
    });
};

