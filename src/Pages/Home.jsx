import React from 'react';
import Banner from '../Components/Banner';
import CardContainer from '../Components/CardContainer';
import AboutSection from '../Components/AboutSection';
import ReviewSection from '../Components/ReviewSection';
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <CardContainer></CardContainer>
            <AboutSection></AboutSection>
            <ReviewSection></ReviewSection>
        </div>
    );
};

export default Home;