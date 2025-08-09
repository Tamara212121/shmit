import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {minusFollowers, minusFollowing, plusFollowers, plusFollowing} from "../src/actions/userAction.js";


const Stats = () => {
    const {followers, following} = useSelector(state => state.stats);
    const {name} = useSelector(state => state.user);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
               <div onClick={() => dispatch(plusFollowers(followers +1))}
                    onContextMenu={e =>{
                        e.preventDefault();
                        if (followers >= 0) {
                            dispatch(minusFollowers(followers -1));
               }
                    }}
                        >Followers: {followers}</div>
                <div onClick={() => dispatch(plusFollowing( following+1))}
                onContextMenu={e =>{
                    e.preventDefault();
                    if (following >= 0){
                        dispatch(minusFollowing(following -1));
                    }
                }}
                >Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;