import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    {
        id: 1,
        title: 'EA Sports FC 26',
        genre: 'Sport',
        platform: 'PS5',
        price: 229,
        image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600',
    },
    {
        id: 2,
        title: 'The Legend of Zelda: Tears of the Kingdom',
        genre: 'Adventure',
        platform: 'Nintendo Switch',
        price: 210,
        image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600',
    },
    {
        id: 3,
        title: 'Call of Duty: Black Ops 7',
        genre: 'Shooter',
        platform: 'Xbox Series X',
        price: 249,
        image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600',
    },
    {
        id: 4,
        title: 'Minecraft',
        genre: 'Sandbox',
        platform: 'PC',
        price: 75,
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600',
    },
];

const gamesSlice = createSlice({
    name: 'games',
    initialState,
    reducers: {
        addGame: (state, action) => {
            state.push(action.payload);
        },
        deleteGame: (state, action) => {
            return state.filter((game) => game.id !== action.payload);
        },
        updateGame: (state, action) => {
            const index = state.findIndex((game) => game.id === action.payload.id);
            if (index !== -1) {
                state[index] = action.payload;
            }
        },
    },
});

export const { addGame, deleteGame, updateGame } = gamesSlice.actions;
export default gamesSlice.reducer;
