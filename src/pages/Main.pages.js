import React from 'react';
import MyComponent from '../components/My.components';

const MainPage = () => {
    const content = "Это контент, переданный через пропсы!";

    return (
        <div>
            <h1>Главная страница</h1>
            <MyComponent content={content} />
        </div>
    );
};

export default MainPage;
