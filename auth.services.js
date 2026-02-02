const API_URL ='http://localhost:3000';

export const login = async (email, password) => {
    const response = await fetch(
        `${API_URL}/users?email=${email}&password=${password}`
    );

    if (!response.ok) {
        throw new Error('Server error');
    }

    const users = await response.json(); // JSON Server returns filtered results as an array, so the first element is extracted to represent the authenticated user
    return users[0] || null;
}

export const register = async (userData) => {
    // Check if email already exists
    const check = await fetch(
        `${API_URL}/users?email=${userData.email}`
    );

    const existingUsers = await check.json();

    if(existingUsers.length > 0) {
        throw new Error("Email already exists");
    }

    // Create user
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {'content-Type': 'application/json'},
        body: JSON.stringify(userData) 
    })

    if(!response.ok) {
        throw new Error("Error creating user");
    }

    return await response.json();
}