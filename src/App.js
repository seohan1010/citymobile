import './App.css';
import MainPost from './component/MainPost';
import NavHeader from './component/NavHeader';
import Footer from './component/Footer';


function App() {
  return (
    <div className="App">
        <NavHeader/>
        <MainPost/>
        <Footer/>
    </div>
  );
}

export default App;
