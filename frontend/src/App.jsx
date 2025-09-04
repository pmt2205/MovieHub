import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import SearchMovie from './pages/SearchMovie';
import SearchCinema from './pages/SearchCinema';
import { ToastContainer } from 'react-toastify';
import MovieDetail from './components/MovieDetail';
import Payment from './pages/Payment';
import PaymentResult from './pages/PaymentResult'
import CinemaDetail from './components/CinemaDetail'
import Profile from './pages/Profile';


const App = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Register' element={<Register />} />
        <Route path='/SearchMovie' element={<SearchMovie />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/SearchCinema" element={<SearchCinema />} />
        <Route path="/payment/:bookingId" element={<Payment />} />
        <Route path='/PaymentResult' element={<PaymentResult />} />
        <Route path="/cinema/:id" element={<CinemaDetail />} />
        <Route path="/profile" element={<Profile />} />

      </Routes>
    </div>
  )
}

export default App

