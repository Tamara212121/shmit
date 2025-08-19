import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface statsState
{
    followers: number,
    following: number
}
const initialState: statsState = {
    followers: 0,
    following: 0,
};
const statsSlice = createSlice({
    name: 'state',
    initialState,
    reducers: {
        changeStats(state, action:PayloadAction<{statsType: keyof statsState; sum: number }>) {
            const {statsType, sum} =  action.payload;
            const res = state[statsType] + sum;
             state[statsType]= res >= 0 ? res : 0;
        }
    }
})
export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;