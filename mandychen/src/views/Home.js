import classname from 'classnames';
import React from 'react';

class Home extends React.Component  {
    // constructor(props) {
    //     super(props);
    //     this.toggleState = this.toggleState.bind(this);
    // }

    // toggleState() {
    //     this.props.toggleNavigationState();
    // }

    render() {
        // const firstLoad = this.props.firstLoad;
        // const navigationOpen = this.props.navigationOpen;

        return (
            <div className={ classname("Home", "content") }>
                <div className={ classname(
                                    "h-screen",
                                    "w-screen"
                                    ) 
                                }>
                    <div>
                        Testing Tester
                    </div>
                </div>
            </div>
        );
    }
}

export default Home;
