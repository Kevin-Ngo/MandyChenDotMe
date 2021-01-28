import classname from 'classnames';
import hero_image from '../public/images/heroimage.png';
import React from 'react';

class Home extends React.Component  {
    render() {
        return (
            <div className={
                classname(
                    "Home"
                )
            }>
                <div className={
                    classname(
                        "flex",
                        "justify-center",
                        "pt-12",
                        "relative"
                    )
                }>
                    <img src={hero_image} alt="hero" />
                </div>
            </div>
        );
    }
}

export default Home;