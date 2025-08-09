export const CHANGE_AVATAR = 'CHANGE_AVATAR';
export const CHANGE_NAME = 'CHANGE_NAME';
export const MIN_FOLLOWERS = 'MIN_FOLLOWERS';
export const PLUS_FOLLOWERS = 'PLUS_FOLLOWERS';
export const MIN_FOLLOWING = 'MIN_FOLLOWING';
export const PLUS_FOLLOWING = 'PLUS_FOLLOWING';

export const changeAvatar = url => ({
    type: CHANGE_AVATAR,
    payload: url
});

export const changeName = name => ({
    type: CHANGE_NAME,
    payload: name
});

export const minusFollowers = followers =>({
    type: MIN_FOLLOWERS,
    payload: followers
});

export const plusFollowers = followers =>({
    type: PLUS_FOLLOWERS,
    payload: followers
});

export const minusFollowing = following =>({
    type: MIN_FOLLOWING,
    payload: following
});

export const plusFollowing = following =>({
    type: PLUS_FOLLOWING,
    payload: following
});