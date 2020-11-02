import classname from 'classnames';
import React from 'react';
import Navigation from './Navigation';

class App extends React.Component  {
    constructor(props) {
        super(props);        
        this.toggleNavigationState = this.toggleNavigationState.bind(this);
        this.state = { 
            navigationOpen : false 
        }
    }

    toggleNavigationState() {
        const currentState = this.state.navigationOpen;
        this.setState({
            navigationOpen: !currentState
        });
    }

    render() {
        const navigationOpen = this.state.navigationOpen;

        return (
            <div>
                <div onClick={ this.toggleNavigationState }>Click Me</div>
                <Navigation
                    navigationOpen={navigationOpen}
                    toggleNavigationState={this.toggleNavigationState}
                />
            </div>
        );
    }
}

export default App;
