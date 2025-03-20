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
            {user ? (
                <>
                    <div className="section-header">
                        <h2>User Information</h2>
                        {!editMode ? (
                            <button
                                className="edit-button"
                                onClick={handleEditClick}
                            >
                                Edit User
                            </button>
                        ) : (
                            <div className="edit-controls">
                                <button className="save-button edit-button" onClick={handleSave}>Save</button>
                                <button className="cancel-button edit-button" onClick={handleCancel}>Cancel</button>
                            </div>
                        )}
                    </div>

                    <div className={`status-badge ${editMode ? updatedUser.status.toLowerCase() : user.status.toLowerCase()}`}>
                        {editMode ? (
                            <>
                                <strong>Status:</strong>
                                <select
                                    name="status"
                                    value={updatedUser.status}
                                    onChange={handleStatusChange}
                                >
                                    <option value="timedOut">Timed Out</option>
                                    <option value="complete">Complete</option>
                                </select>
                            </>
                        ) : (
                            <>
                                <strong>Status:</strong> {user.status}
                            </>
                        )}
                    </div>

                    {showTimeoutPrompt && (
                        <div className="timeout-prompt">
                            <label>
                                Timeout Duration (hours):
                                <input
                                    type="number"
                                    min="1"
                                    value={timeoutDuration}
                                    onChange={(e) => setTimeoutDuration(e.target.value)}
                                />
                            </label>
                            <button onClick={applyTimeout}>Apply Timeout</button>
                        </div>
                    )}

                    <div id="user-info-section">
                        <div id="user-pfp-name">
                            <img src={`${user.pfp ? user.pfp : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}`} />
                            <div>{user.name}</div>
                        </div>
                        <div id="user-info">
                            <div><strong>Email:</strong> {user.email}</div>

                            <div>
                                <strong>Role: </strong>
                                {editMode ? (
                                    canModifyRoles ? (
                                        <select
                                            name="role"
                                            value={updatedUser.role}
                                            onChange={handleInputChange}
                                        >
                                            <option value="client">Client</option>
                                            <option value="admin">Admin</option>
                                            <option value="owner">Owner</option>
                                        </select>
                                    ) : (
                                        user.role
                                    )
                                ) : (
                                    user.role
                                )}
                            </div>

                            <div>
                                <strong>Balance: </strong>
                                {editMode ? (
                                    <input
                                        type="number"
                                        name="balance"
                                        value={updatedUser.balance}
                                        onChange={handleInputChange}
                                    />
                                ) : (
                                    `${user.balance}$`
                                )}
                            </div>

                            <div><strong>Losses:</strong> {user.losses}$</div>
                            <div><strong>Times timed out:</strong> {user.timeoutCount}</div>
                            {(editMode ? updatedUser.status : user.status) === 'timedOut' && (
                                <div>
                                    <strong>Timedout since:</strong>
                                    {editMode ? updatedUser.timeoutTime : user.timeoutTime}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div id="user-unselected">No user selected</div>
            )}
        </section>
    );
}