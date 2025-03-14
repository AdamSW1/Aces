import { useState, useEffect } from "react";
export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch('/api/users');
                const data = await response.json();
                setUsers(data.userData);
                setError(null);
            } catch (err) {
                setError('Failed to fetch users: ' + (err.response?.data?.message || err.message));
                console.error('Error fetching users:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) return <div>Loading users...</div>;
    if (error) return <div className="error">{error}</div>;
    return (
        <div className="user-list-page">
            <div className="user-table-container">
                <table className="user-table">
                    <thead>
                        <tr>
                            <th className="full-name-column">Full Name</th>
                            <th className="status-column">Status</th>
                            <th className="email-column">Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.map((user) => (
                            <tr key={user._id || user.email}>
                                <td className="user-info">
                                    <div className="user-row">
                                        <div className="avatar">
                                            <img
                                                src={`${user.pfp ? user.pfp : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}`}
                                                alt={user.name}
                                            />
                                        </div>
                                        <div className="name">{user.name}</div>
                                    </div>
                                </td>
                                <td>
                                    <span className={`status-badge ${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="email">{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}