import {Link} from 'react-router-dom';
import './Header.css';

function Header (){
    
    return(
        <nav>
            <ul className="navbar">
                <li><Link to ='/home'>Home</Link></li>
                <li><Link to= '/project'>Projects</Link></li>
                <li><Link to='/about'>About</Link></li>
            </ul>
        </nav>
    );
}

export default Header;