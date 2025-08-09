// typeof State = {
//     user:{
//         name: string,
//         avatar: string
//     },
//     stats:{
//         followers: number,
//         following: number
//     }
// }

import {CHANGE_AVATAR, MIN_FOLLOWERS, MIN_FOLLOWING, PLUS_FOLLOWERS, PLUS_FOLLOWING} from "../actions/userAction.js";
import {CHANGE_NAME} from "../actions/userAction.js";

export const shmiterReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, user: {...state.user, avatar: action.payload || state.user.avatar}};
        case CHANGE_NAME:
            return {...state, user: {...state.user, name: action.payload || state.user.name}};
        case PLUS_FOLLOWERS:
            return {...state, stats: {...state.stats, followers: action.payload || state.stats.followers}};
            case MIN_FOLLOWERS: {
                const currentFollowers =  state.stats.followers;
                if (currentFollowers > 0) {
                    return {...state, stats: {...state.stats, followers:  currentFollowers-1}};
                }
                    return state;
            }
            case PLUS_FOLLOWING:
                return {...state, stats: {...state.stats, following: action.payload || state.stats.following}}
        case MIN_FOLLOWING:{
            const currentFollowing =  state.stats.following;
            if (currentFollowing > 0){
                return {...state, stats: {...state.stats, following: currentFollowing-1}};
            }
            return state;
        }

        default: return state;
    }
}