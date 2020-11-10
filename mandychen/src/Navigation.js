import { slide as Menu } from 'react-burger-menu'
import { NavLink } from 'react-router-dom';
import React from 'react';

const routes = [
    { to: '/', label: 'Home' },
    { to: '/work', label: 'Work' },
]

class Navigation extends React.Component  {
    constructor(props) {
        super(props);
        this.toggleState = this.toggleState.bind(this);
        this.state = { 
            navigationOpen: false
        }
    }

    toggleState() {
        this.setState({
            navigationOpen: !this.state.navigationOpen
        });
    }

    render() {
        return (
            <span className="Navigation">
                <Menu
                    customBurgerIcon={ false }
                    isOpen={this.state.navigationOpen}
                    itemListClassName={ "flex flex-col justify-center content-center sm:flex sm:flex-col sm:justify-center sm:content-center md:flex md:flex-col md:justify-start md:content-start" }
                    menuClassName={ "p-0" }
                    noOverlay
                >
                        <span className="menu" onClick={ this.toggleState }></span>
                        <NavLink strict exact to={'/'} key={'/'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Home</NavLink>
                        <NavLink strict exact to={'/work'} key={'/work'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Work</NavLink>
                        <NavLink strict exact to={'/social'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Social</NavLink>
                        <NavLink strict exact to={'/contact'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Contact</NavLink>
                </Menu>

                <p className="menu-btn absolute left-0 bottom-0 pl-10 pb-5 right outline-none" onClick={ this.toggleState }>
                    <span className="font-extrabold text-secondary text-3xl md:text-4xl cursor-pointer outline-none select-none">
                        {this.state.navigationOpen ? "Close" : "Menu"}
                    </span>
                </p>
            </span>
        );
    }
}

export default Navigation;
