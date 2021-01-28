import { NavLink } from 'react-router-dom';
import React from 'react';

class Navigation extends React.Component  {
    constructor(props) {
        super(props);
        this.state = { 
            currentPage: 'home'
        }
    }

    changePage(page) {
        this.setState({
            currentPage: page
        });
    }

    render() {
        return (
            <div className="Navigation pt-10">
                <div className="container mx-auto border-b-2 border-secondary pb-4">
                    <div className="flex justify-evenly">
                        {
                            this.props.routes.map((route, i) => {
                                let activeRoute = this.state.currentPage === route.label;
                                return (
                                    <div>
                                        {/* Web */}
                                        <NavLink 
                                            strict 
                                            exact 
                                            to={route.path} 
                                            key={route.path} 
                                            onClick={ () => this.changePage(route.label) } 
                                            className={`
                                                font-medium
                                                outline-none 
                                                select-none 
                                                text-secondary 
                                                text-center
                                                text-4xl 
                                                px-8 
                                                py-9 
                                                my-5
                                                pb-0 
                                                mb-0 
                                                border-2 
                                                hover:rounded-oval hover:border-secondary ${activeRoute ? "border-2 rounded-oval border-secondary" : "border-transparent"}`}>
                                                {route.label}
                                        </NavLink>

                                        {/* Mobile */}
                                        {/* <NavLink 
                                            strict 
                                            exact 
                                            to={route.path} 
                                            key={route.path} 
                                            onClick={ () => this.changePage(route.label) } 
                                            className={`
                                                hidden
                                                sm:block
                                                font-medium
                                                outline-none 
                                                select-none 
                                                text-secondary 
                                                text-center
                                                text-2xl
                                                text-4xl 
                                                px-8 
                                                py-9 
                                                my-5
                                                pb-0 
                                                mb-0 
                                                border-2 
                                                hover:rounded-oval hover:border-secondary ${activeRoute ? "border-2 rounded-oval border-secondary" : "border-transparent"}`}>
                                                {route.label}
                                        </NavLink> */}
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        );
    }
}

export default Navigation;