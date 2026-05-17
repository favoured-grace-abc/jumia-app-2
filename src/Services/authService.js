const API_BASE_URL = "https://fakestoreapi.com";

export const authService = {
  async login(username, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid username or password");
      }

      const data = await response.json();
      const user = { username, token: data.token, id: Date.now() };
      localStorage.setItem("user", JSON.stringify(user));

      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async signup(userData) {
    try {
      const fakeEmail = `${userData.username}@example.com`;

      const response = await fetch(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: fakeEmail,
          username: userData.username,
          password: userData.password,
          name: {
            firstname: userData.username,
            lastname: "User",
          },
          address: {
            city: "city",
            street: "street",
            number: 1,
            zipcode: "12345",
            geolocation: {
              lat: "0",
              long: "0",
            },
          },
          phone: "1234567890",
        }),
      });

      if (!response.ok) {
        throw new Error("Username already exists");
      }

      const data = await response.json();
      return { success: true, user: data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  logout() {
    localStorage.removeItem("user");
    return { success: true };
  },

  getCurrentUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  },
};
