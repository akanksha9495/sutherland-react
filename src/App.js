import { BrowserRouter, Route, Routes } from 'react-router-dom';
//import './App.css';
import GetAllBooks from './Components/GetAllBooks';
import AddBook from './Components/AddBook';
import EditBook from './Components/EditBook';
import Header from './Components/Header';
import Login from './Components/Login';

function App() {
  return (
    <div className="App">
   
      <BrowserRouter>
         <Header />
        <Routes>
          <Route path='/' element={<Login />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/getallbooks' element={<GetAllBooks />}/>
          <Route path='/addbook' element={<AddBook />}/>
          <Route path='/edit/:id' element={<EditBook />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
