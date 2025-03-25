import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";

export default function SelectedUser({ user, onUserUpdate }) {
    const { t } = useTranslation();
    const [editMode, setEditMode] = useState(false);
    const [updatedUser, setUpdatedUser] = useState(null);
    const [timeoutDuration, setTimeoutDuration] = useState("");
    const [showTimeoutPrompt, setShowTimeoutPrompt] = useState(false);
    const { username, role } = useAuth() ?? {};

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

        if (newStatus === "timedOut" && user.status !== "timedOut") {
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
            timeoutCount: user.timeoutCount + 1,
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
            const response = await fetch("/api/user/update", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedUser),
            });

            if (response.ok) {
                const data = await response.json();
                onUserUpdate(data.user);
                setEditMode(false);
                setShowTimeoutPrompt(false);
                setTimeoutDuration("");
            } else {
                console.error("Failed to update user");
            }
        } catch (error) {
            console.error("Error updating user:", error);
        }
    };

    const canModifyRoles = username && role === "owner";

    return (
        <section id="selected-user-section">
            {user ? (
                <>
                    <div className="section-header">
                        <h2>{t("selectedUser.header")}</h2>
                        {!editMode ? (
                            <button className="edit-button" onClick={handleEditClick}>
                                {t("selectedUser.editButton")}
                            </button>
                        ) : (
                            <div className="edit-controls">
                                <button className="save-button edit-button" onClick={handleSave}>
                                    {t("selectedUser.saveButton")}
                                </button>
                                <button className="cancel-button edit-button" onClick={handleCancel}>
                                    {t("selectedUser.cancelButton")}
                                </button>
                            </div>
                        )}
                    </div>

                    <div className={`status-badge ${editMode ? updatedUser.status.toLowerCase() : user.status.toLowerCase()}`}>
                        {editMode ? (
                            <>
                                <strong>{t("selectedUser.statusBadge.strongStatus")}</strong>
                                <select name="status" value={updatedUser.status} onChange={handleStatusChange} className="option">
                                    <option value="timedOut">{t("selectedUser.statusOptions.timedOut")}</option>
                                    <option value="complete">{t("selectedUser.statusOptions.complete")}</option>
                                </select>
                            </>
                        ) : (
                            <>
                                <strong>{t("selectedUser.statusBadge.strongStatus")}</strong> {t(`selectedUser.statusOptions.${user.status}`)}
                            </>
                        )}
                    </div>

                    {showTimeoutPrompt && (
                        <div className="timeout-prompt">
                            <label>
                                {t("selectedUser.timeoutPrompt.label")}
                                <input type="number" min="1" value={timeoutDuration} onChange={(e) => setTimeoutDuration(e.target.value)} className="option" />
                            </label>
                            <button className="edit-button" onClick={applyTimeout}>
                                {t("selectedUser.timeoutPrompt.applyButton")}
                            </button>
                        </div>
                    )}

                    <div id="user-info-section">
                        <div id="user-pfp-name">
                            <img
                                src={
                                    user.pfp
                                        ? user.pfp
                                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`
                                }
                                alt="User Avatar"
                            />
                            <div>{user.name}</div>
                        </div>
                        <div id="user-info">
                            <div>
                                <strong>{t("selectedUser.userInfo.email")}:</strong> {user.email}
                            </div>

                            <div>
                                <strong>{t("selectedUser.userInfo.role")}:</strong>
                                {editMode ? (
                                    canModifyRoles ? (
                                        <select name="role" value={updatedUser.role} onChange={handleInputChange} className="option">
                                            <option value="client">{t("selectedUser.userInfo.roleOptions.client")}</option>
                                            <option value="admin">{t("selectedUser.userInfo.roleOptions.admin")}</option>
                                            <option value="owner">{t("selectedUser.userInfo.roleOptions.owner")}</option>
                                        </select>
                                    ) : (
                                        user.role
                                    )
                                ) : (
                                    t(`selectedUser.userInfo.roleOptions.${user.role}`)
                                )}
                            </div>

                            <div>
                                <strong>{t("selectedUser.userInfo.balance")}:</strong>
                                {editMode ? (
                                    <input type="number" name="balance" value={updatedUser.balance} onChange={handleInputChange} className="option" />
                                ) : (
                                    `${user.balance}$`
                                )}
                            </div>

                            <div>
                                <strong>{t("selectedUser.userInfo.losses")}:</strong> {user.losses}$
                            </div>
                            <div>
                                <strong>{t("selectedUser.userInfo.timesTimedOut")}:</strong> {user.timeoutCount}
                            </div>
                            {(editMode ? updatedUser.status : user.status) === "timedOut" && (
                                <div>
                                    <strong>{t("selectedUser.userInfo.timedOutSince")}:</strong>
                                    {editMode ? updatedUser.timeoutDate : user.timeoutDate}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <div id="user-unselected">{t("selectedUser.noUserSelected")}</div>
            )}
        </section>
    );
}