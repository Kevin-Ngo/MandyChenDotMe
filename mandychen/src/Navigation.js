import classname from 'classnames';
import React from 'react';

class Navigation extends React.Component  {
    constructor(props) {
        super(props);
        this.toggleState = this.toggleState.bind(this);
    }

    toggleState() {
        this.props.toggleNavigationState();
    }

    render() {
        const firstLoad = this.props.firstLoad;
        const navigationOpen = this.props.navigationOpen;

        return (
            <div className="Navigation">
                <div className={ classname(
                                    "h-screen",
                                    "w-screen",
                                    "bg-primary",
                                    "flex",
                                    "flex-col",
                                    "justify-center",
                                    "items-center",
                                    "absolute",
                                    "top-0",
                                    "animate__animated",
                                    {
                                        hidden: firstLoad,
                                        animate__fadeInLeft: navigationOpen,
                                        animate__fadeOutLeft: !navigationOpen
                                    }
                                    ) 
                                }>
                    <span className="close-btn" onClick={ this.toggleState }></span>
                    <div className="text-secondary font-light text-center text-3xl px-2 py-9 my-5 m-2">Home</div>
                    <div className="text-secondary font-light text-center text-3xl px-2 py-9 my-5 m-2">Work</div>
                    <div className="text-secondary font-light text-center text-3xl px-2 py-9 my-5 m-2">Social</div>
                    <div className="text-secondary font-light text-center text-3xl px-2 py-9 my-5 m-2">Contact</div>
                </div>
            </div>
        );
    }
}

export default Navigation;
