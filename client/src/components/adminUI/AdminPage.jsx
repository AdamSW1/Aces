import UserList from './UserList';
import '../../styles/adminPage.css';

/**
 * @name AdminPage
 * @description the top level component for the admin page
 * @returns {React.JSX.Element} A component with the list of users
 */
export default function AdminPage() {

  return (
    <section id="admin-page">
      <UserList />
    </section>
  );
}