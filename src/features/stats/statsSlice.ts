import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {StatsType} from "../../utils/constants.ts";
// interface statsState
// {
//     followers: number,
//     following: number
// }
// const initialState: statsState = {
//     followers: 0,
//     following: 0,
// };
interface StatsPayload {
    // statsType: 'following' | 'followers';
    // sum: number;
    statsType: StatsType;
    sum: number;
}
const statsSlice = createSlice({
    name: 'state',
    initialState:{
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats(state, action:PayloadAction<StatsPayload>) {
            const {statsType, sum} =  action.payload;
            const res = state[statsType] + sum;
             state[statsType]= res >= 0 ? res : 0;
        }
    }
})
export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;