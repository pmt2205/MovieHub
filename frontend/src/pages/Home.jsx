import React from 'react';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import MovieList from '../components/MovieList';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="bg-gray-950 text-gray-100">
            <Header />
            <Navbar />
            <MovieList />
            <Footer />
        </div>
    );
};

export default Home;