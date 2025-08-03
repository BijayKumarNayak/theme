import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store';
import { themeClasses } from './theme';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const theme = useSelector((state: RootState) => state.theme.currentTheme);

  return (
  <div className="min-h-screen transition-all duration-500">
    <Router>
      <Header />

      {theme === 'theme2' ? (
        <div className="flex">
          <Sidebar />
          <AnimatePresence mode="wait">
            <motion.main
              key={theme}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`${themeClasses[theme]} flex-1 p-4 mt-16 min-h-[calc(100vh-4rem)]`}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </motion.main>
          </AnimatePresence>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.main
            key={theme}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`${themeClasses[theme]} p-4 mt-16 min-h-[calc(100vh-4rem)]`}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
      )}
    </Router>
  </div>
);

}

export default App;