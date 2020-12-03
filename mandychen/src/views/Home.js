import classname from 'classnames';
import circle from '../public/images/circle.png'
import mandychen1Image from '../public/images/mandychen1.jpeg';
import mandychen2Image from '../public/images/mandychen2.JPG';
import React from 'react';

class Home extends React.Component  {
    render() {
        return (
            <div className={ classname("Home") }>
                <div className={ classname(
                                    "h-screen",
                                    "w-screen",
                                    "grid",
                                    "grid-cols-4",
                                    "auto-rows-min",
                                    "auto-cols-min",
                                    "sm:grid-cols-2"
                                    ) 
                                }>
                    {/* <span className="md:hidden mobile">
                        <div className="
                            title text-4xl text-secondary font-extrabold pt-10 flex items-center relative
                        ">
                            <span>Mandy Chen</span>
                        </div>

                        <img className="
                            max-w-xxs absolute pt-10
                        " src={circle}></img>

                        <img className="
                            relative max-w-sm ml-10 mt-5 left-auto
                        " src={mandychen1Image}></img>

                        <p className="bio1 text-secondary text-lg w-3/5 ml-10 z-10">
                            <p className="pl-5">I am a Los Angeles-</p>
                            based writer, digital marketing manager, and fashion student
                        </p>

                        <img className="
                            max-w-xxs relative mt-32 z-0 r-4
                        " src={mandychen2Image}></img>

                        <img className="
                            max-w-xxxxs absolute
                        "src={circle}></img>

                        <p className="bio2 text-secondary text-lg w-full">
                            <p className="pl-24">
                                Beyond work, I am an
                            </p>
                            <p className="pl-48">amateur film</p>
                            <p className="pl-32 overflow-auto">
                                photographer and roller-skater.
                            </p>
                        </p>
                    </span>
                    
                    <span className="flex flex-wrap">
                        <span className="
                            text-secondary title font-extrabold
                        ">
                            Mandy Chen
                        </span>
                    </span>         */}
                
                    <div className="
                        pt-4 pr-2 flex justify-end items-center
                        sm:col-span-2
                    ">
                        <hr></hr>
                    </div>
                    <div className="
                        col-span-3 col-start-2 pt-4 flex items-center font-extrabold text-secondary text-5xl whitespace-no-wrap
                        sm:justify-end sm:col-auto sm:col-start-4
                    ">
                        Mandy Chen
                    </div>

                </div>
            </div>
        );
    }
}

export default Home;
