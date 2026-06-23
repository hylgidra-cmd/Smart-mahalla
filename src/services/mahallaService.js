import api from './api';

export const getAholiVaBandlik = async () => {
    try {
        const response = await api.get('/api/mahalla/avb/');
        return response.data;
    } catch (err) {
        console.error(err);
        return [];
    }
};

export const getInfratuzilma = async () => {
    try {
        const response = await api.get('/api/mahalla/infra/');
        return response.data;
    } catch (err) {
        console.error(err);
        return [];
    }
};
// ... oldingi kodlar (getAholiVaBandlik, getInfratuzilma) o'z joyida turadi

// YANGI: Bazaga saqlash funksiyasi
export const saveAreaToDatabase = async (areaData) => {
    try {
        // DIQQAT: Bu yerdagi URL manzillarni Djangodagi o'z API yizga moslaysiz
        const endpoint = areaData.type === 'Tuman'
            ? 'https://sdatabase.pythonanywhere.com/api/rayon/create/'  // Rayon uchun API
            : 'https://sdatabase.pythonanywhere.com/api/mahalla/create/'; // Mahalla uchun API

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Agar avtorizatsiya kerak bo'lsa token qo'shasiz:
                // 'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(areaData)
        });

        if (!response.ok) throw new Error("Saqlashda xatolik yuz berdi");
        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};