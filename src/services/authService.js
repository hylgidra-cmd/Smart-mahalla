import api from './api';

export const loginUser = async (username, password) => {
    try {
        // API ga username va password yuboramiz
        const response = await api.post('/api/token/', {
            username,
            password
        });

        // Agar tokenlar kelsa, ularni localStorage'ga saqlaymiz
        if (response.data.access) {
            localStorage.setItem('access_token', response.data.access); //
            localStorage.setItem('refresh_token', response.data.refresh); //
        }

        return response.data;
    } catch (error) {
        console.error("Avtorizatsiyada xatolik:", error);
        throw error;
    }
};

export const logoutUser = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
};