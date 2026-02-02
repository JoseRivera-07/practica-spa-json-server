const KEY = 'user';

export const saveUserToStorage = (user) => {
    localStorage.setItem(KEY, JSON.stringify(user));
}

export const getUserFromStorage = () => {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : null;
}

export const clearStorage = () => {
    localStorage.removeItem(KEY);
}