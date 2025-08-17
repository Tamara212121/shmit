import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {plusFollowing, minusFollowing, plusFollowers, minusFollowers} from "../src/features/stats/statsSlice.js";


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
                        dispatch(minusFollowers());
                    }}
                        >Followers: {followers}</div>
                <div onClick={() => dispatch(plusFollowing( following+1))}
                onContextMenu={e =>{
                    e.preventDefault();
                    dispatch(minusFollowing());
                }}
                >Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;