import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    followers: 0,
    following: 0
}

const statsSlice = createSlice({
    name: "stats",
    initialState,
    reducers: {
        plusFollowers:(state, action) => {
            state.followers = action.payload ?? state.followers;
        },
        minusFollowers:(state) => {
            if (state.followers > 0) state.followers-=1;
        },
        plusFollowing:(state, action) => {
            state.following = action.payload ?? state.following;
        },
        minusFollowing:(state) => {
            if (state.following > 0) state.following-=1;
        },
    },
});

export const {plusFollowers, minusFollowers, plusFollowing, minusFollowing} = statsSlice.actions;
export default statsSlice.reducer;