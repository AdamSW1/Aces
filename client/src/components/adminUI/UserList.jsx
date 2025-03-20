import { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import SelectedUser from "./SelectedUser";
import '../../styles/adminUserPage.css';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    // Sorting state variables
    const [sortField, setSortField] = useState('name');
    const [sortDirection, setSortDirection] = useState('asc');

    // pagination settings
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 5;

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

    // function for when a user is updated in the SelectedUser component
    const handleUserUpdate = (updatedUser) => {
        setSelectedUser(updatedUser);
        setUsers(prevUsers => 
            prevUsers.map(user => 
                user._id === updatedUser._id ? updatedUser : user
            )
        );
    };

    const sortedUsers = [...users].sort((a, b) => {

        // sort numbers
        if (sortField === 'balance'
            || sortField === 'timeoutCount'
            || sortField === 'age'
            || sortField === 'losses') {
            return sortDirection === 'asc'
                ? a[sortField] - b[sortField]
                : b[sortField] - a[sortField];
        // sort string values
        } else {
            const valueA = a[sortField]?.toString().toLowerCase() || '';
            const valueB = b[sortField]?.toString().toLowerCase() || '';

            if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1;
            if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        }
    });

    const itemOffset = currentPage * itemsPerPage;
    const endOffset = Math.min(itemOffset + itemsPerPage, sortedUsers.length);
    const currentUsers = sortedUsers.slice(itemOffset, endOffset);
    const pageCount = Math.ceil(sortedUsers.length / itemsPerPage);

    if (loading) return <div>Loading users...</div>;
    if (error) return <div className="error">{error}</div>;

    const handlePageClick = (event) => {
        setCurrentPage(event.selected);
    };

    const handleSort = (field) => {
        if (field === sortField) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
        // Reset current page when sorting
        setCurrentPage(0);
    };


    const getSortIndicator = (field) => {
        if (sortField !== field) return null;
        return sortDirection === 'asc' ? ' ↑' : ' ↓';
    };

    return (
        <section id="user-page">
            <div className="user-list-page">
                <div className="user-table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th
                                    className="full-name-column"
                                    onClick={() => handleSort('name')}
                                >
                                    Username {getSortIndicator('name')}
                                </th>
                                <th
                                    className="status-column"
                                    onClick={() => handleSort('status')}
                                >
                                    Status {getSortIndicator('status')}
                                </th>
                                <th
                                    className="email-column"
                                    onClick={() => handleSort('email')}
                                >
                                    Email {getSortIndicator('email')}
                                </th>
                                <th
                                    className="balance-column"
                                    onClick={() => handleSort('balance')}
                                >
                                    Balance {getSortIndicator('balance')}
                                </th>
                                <th
                                    className="timeOuts-column"
                                    onClick={() => handleSort('timeoutCount')}
                                >
                                    Timeouts {getSortIndicator('timeoutCount')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentUsers.map((user) => (
                                <tr key={user._id} onClick={() => setSelectedUser(user)}>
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
                                    <td className="balance">{user.balance}$</td>
                                    <td className="timeOuts">{user.timeoutCount}</td>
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
                    forcePage={currentPage}
                />
            </div>
            <SelectedUser user={selectedUser} onUserUpdate={handleUserUpdate} />
        </section>
    );
}