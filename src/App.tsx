import { Outlet } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/header/Header';

function App() {
  return (
    <>
      <Header />
      <div className="flex h-screen">
        {/* Fixed Sidebar */}
        <Sidebar />

        {/* Main Content Area - This is what scrolls */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}

export default App;