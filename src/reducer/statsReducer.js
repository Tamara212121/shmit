import {MIN_FOLLOWERS, MIN_FOLLOWING, PLUS_FOLLOWERS, PLUS_FOLLOWING} from "../actions/userAction.js";
const defaultState = {
        followers: 0,
        following: 0
    }
export const statsReducer = (state = defaultState, action) => {
    switch (action.type) {
        case PLUS_FOLLOWERS:
            return {...state, followers: action.payload || state.followers};
        case MIN_FOLLOWERS: {
            const currentFollowers = state.followers;
            if (currentFollowers > 0) {
                return {...state, followers: currentFollowers - 1};
            }
            return state;
        }
        case PLUS_FOLLOWING:
            return {...state, following: action.payload || state.following};
        case MIN_FOLLOWING: {
            const currentFollowing = state.following;
            if (currentFollowing > 0) {
                return {...state, following: currentFollowing - 1};
            }
            return state;
        }

        default: return state;
    }
}