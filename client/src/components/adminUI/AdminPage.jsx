import { useState } from 'react';
import UserList from './UserList';
import '../../styles/adminPage.css';

export default function AdminPage() {

  const [currentPage, setCurrentPage] = useState('users');

  return (
    <section id="admin-page">
      <aside id="admin-page-select">
        <div
          className={`admin-aside-select ${currentPage === 'users' ? 'admin-selected-page' : ''}`}
          id="admin-aside-user-select"
          onClick={()=>{setCurrentPage('users');}}
        >
          <img id="admin-user-icon" src="./assets/usersIcon.svg" />
          <div>Users</div>
        </div>
        <div
          className={`admin-aside-select ${currentPage === 'monitor' ? 'admin-selected-page' : ''}`}
          id="admin-aside-monitor-select"
          onClick={()=>{setCurrentPage('monitor');}}
        >
          <img id="admin-monitor-icon" src="./assets/systemMonitor.svg" />
          <div>Monitor</div>
        </div>
      </aside>
      <section id="admin-main-page">
        { currentPage === 'users'
        ? 
          <UserList />
        : <div> coming soon</div>
        }
      </section>
    </section>
  );
}