import api from '../utils/api';
import { food_list } from '../assets/assets';

export const getFoodItems = async () => {
    try {
        const response = await api.get('/food');
        // Handle both API response formats
        if (response.data.data) {
            return response.data.data;
        } else if (response.data) {
            return response.data;
        }
        // Fallback to sample data if API response is empty
        return food_list;
    } catch (error) {
        console.log('Using sample data due to API error:', error);
        return food_list;
    }
};

export const getFoodItem = async (id) => {
    try {
        const response = await api.get(`/food/${id}`);
        // Handle both API response formats
        if (response.data.data) {
            return response.data.data;
        } else if (response.data) {
            return response.data;
        }
        throw new Error('Food item not found');
    } catch (error) {
        const fallbackItem = food_list.find(item => item._id === id);
        if (fallbackItem) return fallbackItem;
        throw new Error(error.response?.data?.message || 'Failed to fetch food item');
    }
};

export const getFoodByCategory = async (category) => {
    try {
        const response = await api.get(`/food/category/${category}`);
        // Handle both API response formats
        if (response.data.data) {
            return response.data.data;
        } else if (response.data) {
            return response.data;
        }
        throw new Error('Food items not found');
    } catch (error) {
        const fallbackItems = food_list.filter(item => item.category === category);
        if (fallbackItems.length > 0) return fallbackItems;
        throw new Error(error.response?.data?.message || 'Failed to fetch food items by category');
    }
};