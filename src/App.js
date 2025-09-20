import Header from './Header.jsx';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import HomePage from './HomePage.jsx';

function App() {
  return (
   
    <BrowserRouter>
       <div className="App"> 
          <Header></Header>
          <Routes>
            <Route path="Home" element={<HomePage></HomePage>}></Route>
          </Routes>

        </div>
    </BrowserRouter>
  );
}

export default App;
