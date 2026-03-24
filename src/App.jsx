import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Food from './components/Food.jsx';

function App() {
  return (
    
    <div className="bg-black min-h-screen text-pink-300">

      <Header />

      
      <main className="p-6 text-center">

        
        <h1 className="text-4xl font-bold text-pink-400 bg-black p-6 rounded-xl shadow-lg animate-pulse">
          💕 Cami's Site 💕
        </h1>

        
        <h2 className="text-pink-200 mt-4 text-lg">
          Welcome to my website ✨
        </h2>

        
        <div className="mt-6 bg-pink-900/30 p-4 rounded-xl shadow-md">
          <Food />
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default App;