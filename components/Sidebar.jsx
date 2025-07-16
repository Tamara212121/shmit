import Stats from "./Stats.jsx";

const Sidebar = ({user, stats, changeAvatar}) => {
    return (
        <div className={'sidebar'}>
            <Stats changAvatar = {changeAvatar} user={user} stats={stats}/>
        </div>
    );
};

export default Sidebar;