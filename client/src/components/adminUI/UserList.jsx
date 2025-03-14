import { useState, useEffect } from "react";
export default function UserList() {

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
}