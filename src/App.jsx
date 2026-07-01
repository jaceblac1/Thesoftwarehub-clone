import Navbar from './Components/Navbar/Navbar';
import Mission from './Components/Mission/Mission';
import Build from './Components/Build/Build';
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Mission />
        <Build />
      </main>
    </>
  );
}
export default App;