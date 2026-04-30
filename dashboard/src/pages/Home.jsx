import Sidebar from './Sidebar';
import './Home.css';

function Home() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="lamanNgPage">
        <p>This is home</p>
      </main>
    </div>
  );
}

export default Home;