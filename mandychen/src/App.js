import React from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { CSSTransition } from "react-transition-group";

import Home from './views/Home';
import Navigation from './Navigation';
import Work from './views/Work';

const routes = [
    { path: '/', label: 'Home', Component: Home },
    { path: '/work', label: 'Work', Component: Work }
];

class App extends React.Component  {
    constructor(props) {
        super(props);        
        this.toggleNavigationState = this.toggleNavigationState.bind(this);
        this.state = { 
            navigationOpen: false
        }
    }

    toggleNavigationState() {
        this.setState({
            navigationOpen: !this.state.navigationOpen
        });
    }
    
    render() {
        return (
            <BrowserRouter>
                <div className="App">

                    <Navigation
                        navigationOpen={this.state.navigationOpen}
                        toggleNavigationState={this.toggleNavigationState}
                    />

                    {
                        routes.map(
                            ({ path, Component }) => (
                                <Route key={path} exact path={path}>
                                    {
                                        <CSSTransition
                                            in={true}
                                            appear={true}
                                            timeout={300}
                                            classNames="fade"
                                        >
                                            <div className="page">
                                                <Component />
                                            </div>
                                        </CSSTransition>
                                    }
                                </Route>
                            )

                        )
                    }

                </div>
            </BrowserRouter>
        );
    }
}

export default App;
