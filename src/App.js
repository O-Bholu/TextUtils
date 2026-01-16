import './App.css';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar title="TextUtils"  aboutText="About"  homeText="Home"/> 
      {/* <Navbar/> -> for when above line not define automic call default props */}
    </>
  );
}

export default App;
