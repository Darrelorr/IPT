import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/" end className="nav-link">Home</NavLink>
        <NavLink to="/students" className="nav-link">Students</NavLink>
        <NavLink to="/car" className="nav-link">Car</NavLink>
        <NavLink to="/users" className="nav-link">Users</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;