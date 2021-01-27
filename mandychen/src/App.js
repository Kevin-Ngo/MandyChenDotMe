import React from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { CSSTransition } from "react-transition-group";

import Contact from './views/Contact';
import Home from './views/Home';
import Work from './views/Work';

import Navigation from './components/Navigation';
const routes = [
    { path: '/', label: 'Home', Component: Home },
    { path: '/work', label: 'Work', Component: Work },
    { path: '/contact', label: 'Contact', Component: Contact }
];

class App extends React.Component  {    
    render() {
        return (
            <BrowserRouter>
                <div className="App">

                    <Navigation
                        routes={routes}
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