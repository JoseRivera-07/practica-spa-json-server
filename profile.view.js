import { getUserFromStorage, saveUserToStorage } from '../utils/storage.js';

export const renderProfile = (container) => {
  const user = getUserFromStorage();

  container.innerHTML = `
    <h2>Profile</h2>
    <p>Email: ${user.email}</p>

    <form id="update-form">
      <input type="email" id="new-email" placeholder="New email" required />
      <button type="submit">Update</button>
    </form>

    <p id="message"></p>
  `;

  const form = document.getElementById('update-form');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newEmail = document.getElementById('new-email').value.trim();

    try {
      const response = await fetch(
        `http://localhost:3000/users/${user.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: newEmail })
        }
      );

      if (!response.ok) throw new Error('Update failed');

      const updatedUser = await response.json();

      saveUserToStorage({
        ...user,
        email: updatedUser.email
      });

      document.getElementById('message').textContent =
        'Profile updated successfully';

    } catch (error) {
      document.getElementById('message').textContent = error.message;
    }
  });
};
