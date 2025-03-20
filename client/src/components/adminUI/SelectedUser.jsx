import { useState } from 'react';

    const [editMode, setEditMode] = useState(false);
    const [updatedUser, setUpdatedUser] = useState(null);
    const [timeoutDuration, setTimeoutDuration] = useState("");
    const [showTimeoutPrompt, setShowTimeoutPrompt] = useState(false);
    const canModifyRoles = username && (role === 'owner');

    return (
        <section id="selected-user-section">
            {user ?
                <>
                    <h2>User Information</h2>
                    <div className={`status-badge ${user.status.toLowerCase()}`}>
                        <strong>Status:</strong> {user.status}
                    </div>
                    <div id="user-info-section">
                        <div id="user-pfp-name">
                            <img src={`${user.pfp ? user.pfp : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}`} />
                            <div>{user.name}</div>
                        </div>
                        <div id="user-info">
                            <div><strong>Email:</strong> {user.email}</div>
                            <div><strong>Role:</strong> {user.role}</div>
                            <div><strong>Balance:</strong> {user.balance}$</div>
                            <div><strong>Losses:</strong> {user.losses}$</div>
                            <div><strong>Times timed out:</strong> {user.timeoutCount}</div>
                            {user.status === 'timedOut'
                                ?
                                <div><strong>Timedout since:</strong> {user.timeoutTime}</div>
                                : ''
                            }
                        </div>
                    </div>
                </>
                : <div id="user-unselected"> no user selected</div>
            }
        </section>
    );
}