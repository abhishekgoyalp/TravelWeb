import { Routes, Route } from 'react-router-dom';
import './App.css'
import { Home } from './routes/home';
import { About } from './routes/about';
import { Contact } from './routes/contact';
import { Packages } from './routes/packages';
import { Travel } from './routes/Travel';

export const App = () => {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/packages' element={<Packages />} />
        <Route path='/travel' element={<Travel />} />
      </Routes>
    </div>
  )
}