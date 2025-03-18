import { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import SelectedUser from "./SelectedUser";
import '../../styles/adminUserPage.css';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    // pagination settings
    const [itemOffset, setItemOffset] = useState(0);
    const itemsPerPage = 5;

    const endOffset = itemOffset + itemsPerPage;
    const currentUsers = users.slice(itemOffset, endOffset);
    const pageCount = Math.ceil(users.length / itemsPerPage);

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

    const handlePageClick = (event) => {
        const newOffset = (event.selected * itemsPerPage) % users.length;
        setItemOffset(newOffset);
    };

    return (
        <section id="user-page">
            <div className="user-list-page">
                <div className="user-table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th className="full-name-column">Full Name</th>
                                <th className="status-column">Status</th>
                                <th className="email-column">Email</th>
                                <th className="balance-column">Balance</th>
                                <th className="timeOuts-column">Timeouts</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.map((user) => (
                                <tr key={user._id} onClick={() => setSelectedUser(user)}>
                                    <td className="user-info">
                                        <div className="user-row">
                                            <div className="avatar">
                                                <img
                                                    // if the user doesnt have a profile picture for any reason, this api makes one using their name! 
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
                                    <td className="email"> {user.email}</td>
                                    <td className="balance"> {user.balance} </td>
                                    <td className="timeOuts"> {user.timeoutCount} </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <ReactPaginate
                    breakLabel="..."
                    nextLabel="Next >"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={3}
                    pageCount={pageCount}
                    previousLabel="< Previous"
                    renderOnZeroPageCount={null}
                    containerClassName="pagination"
                    pageLinkClassName="page-num"
                    previousLinkClassName="page-num"
                    nextLinkClassName="page-num"
                    activeLinkClassName="active"
                />
            </div>
            <SelectedUser user={selectedUser} />
        </section>
    );
}