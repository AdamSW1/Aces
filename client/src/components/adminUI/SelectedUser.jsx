import { useState } from 'react';
import { useAuth } from "../../hooks/useAuth";


export default function SelectedUser({ user, onUserUpdate }) {
    const [editMode, setEditMode] = useState(false);
    const [updatedUser, setUpdatedUser] = useState(null);
    const [timeoutDuration, setTimeoutDuration] = useState("");
    const [showTimeoutPrompt, setShowTimeoutPrompt] = useState(false);
    const { username, role, refreshSession } = useAuth() ?? {};


    const handleEditClick = () => {
        setUpdatedUser({ ...user });
        setEditMode(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUpdatedUser({ ...updatedUser, [name]: value });
    };

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;

        if (newStatus === 'timedOut' && user.status !== 'timedOut') {
            setShowTimeoutPrompt(true);
            setUpdatedUser({ ...updatedUser, status: newStatus });
        } else {
            setShowTimeoutPrompt(false);
            setUpdatedUser({ ...updatedUser, status: newStatus });
        }
    };

    const applyTimeout = () => {
        const currentDate = new Date().toISOString();

        const timeoutUpdates = {
            ...updatedUser,
            timeoutDate: currentDate,
            timeoutTime: timeoutDuration,
            timeoutCount: (user.timeoutCount || 0) + 1
        };

        setUpdatedUser(timeoutUpdates);
        setShowTimeoutPrompt(false);
    };

    const handleCancel = () => {
        setEditMode(false);
        setShowTimeoutPrompt(false);
        setTimeoutDuration("");
    };

    const handleSave = async () => {
        try {
            const response = await fetch('/api/user/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedUser),
            });

            if (response.ok) {
                const data = await response.json();
                onUserUpdate(data.user);
                setEditMode(false);
                setShowTimeoutPrompt(false);
                setTimeoutDuration("");
                refreshSession();
            } else {
                console.error('Failed to update user');
            }
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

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