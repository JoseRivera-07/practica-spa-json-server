import {renderLogin} from '../views/login.view.js';
import {renderRegister} from '../views/register.view.js';
import {rendeProfile} from '../views/profile.view.js';
import {getUserFromStorage} from '../utils/storage.js';

const routes = {
    '#/login': renderLogin,
    '#/register': renderRegister,
    '#/profile': rendeProfile,
};

export const router = () => {
    const app = document.getElementById('app');
    const hash = window.location.hash || '#/login';
    const user = getUserFromStorage();

    // Protected route: Routes are protected before rendering to avoid exposing private information.

    if (hash === '#/profile' && !user) {
        window.location.hash = '#/login';
        return;
    }

    const render = routes[hash];
    app.innerHTML = '';
    render(app);
}