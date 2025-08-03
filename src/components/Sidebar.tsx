import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';


const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, [location.pathname]);
  const toggleSidebar = () => setIsOpen(!isOpen);
  return (
    <div className='mt-16 '>
      <button
        onClick={toggleSidebar}
        className="p-4 text-3xl text-black md:hidden focus:outline-none"
      >
        ☰
      </button>
      <div
          className={`fixed top-0 left-0 h-full bg-gray-800 text-white p-6 transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
    z-40 md:translate-x-0 md:relative md:z-auto md:w-48 mt-16 md:mt-0`}
      >
       
        <nav className="flex flex-col gap-4">
          <Link to="/" className="hover:text-blue-300">Home</Link>
          <Link to="/about" className="hover:text-blue-300">About</Link>
          <Link to="/contact" className="hover:text-blue-300">Contact</Link>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
