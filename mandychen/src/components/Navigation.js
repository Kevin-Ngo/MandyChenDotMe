import { NavLink } from 'react-router-dom';
import React from 'react';

class Navigation extends React.Component  {
    constructor(props) {
        super(props);
        this.state = { 
            currentPage: 'Home'
        }
    }

    changePage(page) {
        this.setState({
            currentPage: page
        });
    }

    render() {
        return (
            <div className="Navigation">
                {
                    this.props.routes.map((route, i) => {
                        let activeRoute = this.state.currentPage == route.label;
                        return (

                            <NavLink 
                                strict 
                                exact 
                                to={route.path} 
                                key={route.path} 
                                onClick={ () => this.changePage(route.label) } 
                                className={`font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline ${activeRoute ? "text-indigo-700" : ""}`}>
                                    {route.label}
                            </NavLink>
                        )
                    })
                }
            </div>
        );
    }
}

export default Navigation;