import Header from './Header.jsx';
import './HomePage.css';

function HomePage(){
    return(

        <div style={{display: 'flex'}}>
            <div className="heroText">
                <p >Hi my name is,</p> 
                <h1>Ruben</h1>
                <h1>Reut</h1>
            </div>

            <div className="heroImage">
                <img className="profile" src="profile.png"></img>
            </div>
        </div>
      
    )
}

export default HomePage;
