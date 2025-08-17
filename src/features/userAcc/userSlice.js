import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    name: 'Monster',
    avatar: 'https://gravatar.com/avatar/000?d=monsterid'
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        changeName: (state, action) => {state.name = action.payload},
        changeAvatar:(state, action) => {state.avatar = action.payload},
    }
});

export const {changeName, changeAvatar} = userSlice.actions;
export default userSlice.reducer;