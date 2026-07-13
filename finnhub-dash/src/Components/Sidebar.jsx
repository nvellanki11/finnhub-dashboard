import { NavLink } from 'react-router';
import './Sidebar.css';

export default function Sidebar() {
    return (
        <nav className='sidebar'>
            <NavLink to='/' end className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                Home
            </NavLink>
            <NavLink to='/about' className={({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                About
            </NavLink>
        </nav>
    );
}
