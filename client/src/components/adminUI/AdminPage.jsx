import '../../styles/adminPage.css';

export default function AdminPage(){
  return(
    <section id="admin-page">
      <aside id="admin-page-select">
        <div className="admin-aside-select" id="admin-aside-user-select">
          <img id="admin-user-icon" src="./assets/usersIcon.svg" />
          <div>Users</div>
        </div>
        <div className="admin-aside-select" id="admin-aside-monitor-select" >
          <img id="admin-monitor-icon" src="./assets/systemMonitor.svg" />
          <div>Monitor</div>
        </div>
      </aside>
    </section>
  );
}