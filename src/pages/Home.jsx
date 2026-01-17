import React from 'react';
import CoverSection from '../components/CoverSection';
import TableOfContents from '../components/TableOfContents';
import ArticleSection from '../components/ArticleSection';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <CoverSection />
            <TableOfContents />
            <ArticleSection />
            <Footer />
        </>
    );
};

export default Home;
