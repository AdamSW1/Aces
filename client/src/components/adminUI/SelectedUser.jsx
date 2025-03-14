
export default function SelectedUser({user}) {
    
    console.log(user);
    return (
        <section id="selected-user-section">
            {user ?
                <>
                    <h2>User Information</h2>
                    <div id="user-info">
                        <img src={`${user.pfp ? user.pfp : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}`} />
                    </div>
                </>
            : <div id="user-unselected"> no user selected</div>
            }
        </section>
    );
}