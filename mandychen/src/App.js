import classname from 'classnames';
import React from 'react';
import Navigation from './Navigation';

class App extends React.Component  {
    constructor(props) {
        super(props);        
        this.toggleNavigationState = this.toggleNavigationState.bind(this);
        this.state = { 
            firstLoad: true,
            navigationOpen: false
        }
    }

    toggleNavigationState() {
        const currentState = this.state.navigationOpen;
        this.setState({
            firstLoad: false,
            navigationOpen: !currentState
        });
    }

    render() {
        const firstLoad = this.state.firstLoad;
        const navigationOpen = this.state.navigationOpen;

        return (
            <div>
                <div onClick={ this.toggleNavigationState }>Click Me</div>
                <Navigation
                    firstLoad={firstLoad}
                    navigationOpen={navigationOpen}
                    toggleNavigationState={this.toggleNavigationState}
                />
            </div>
        );
    }
}

export default App;
