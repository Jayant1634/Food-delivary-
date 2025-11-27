import React from 'react';
import './Home.css';
import Header from '../../components/Header/Header';
import MenuExplorer from '../../components/MenuExplorer/MenuExplorer';
import TopDishes from '../../components/TopDishes/TopDishes';

const Home = () => {
    return (
        <div className="home">
            <Header />
            <MenuExplorer />
            <TopDishes />
        </div>
    );
};

export default Home;