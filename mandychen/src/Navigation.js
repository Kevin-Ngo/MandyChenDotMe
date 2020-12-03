import { slide as Menu } from 'react-burger-menu'
import { NavLink } from 'react-router-dom';
import menuIcon from './public/images/menu-icon.png';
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
                    right
                >
                        <span className="menu" onClick={ this.toggleState }></span>
                        <NavLink strict exact to={'/'} key={'/'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Home</NavLink>
                        <NavLink strict exact to={'/work'} key={'/work'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Work</NavLink>
                        <NavLink strict exact to={'/social'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Social</NavLink>
                        <NavLink strict exact to={'/contact'} onClick={ this.toggleState } className="font-medium outline-none select-none text-secondary text-center text-6xl px-2 py-9 my-5 m-2 pb-0 mb-0 hover:underline">Contact</NavLink>
                </Menu>

                {/* mobile navigation */}
                <p className="menu-btn-mobile flex absolute md:hidden md:flex-none right-0 bottom-0 pb-5 right outline-none" onClick={ this.toggleState }>
                    <span className="font-extrabold text-secondary text-4xl md:text-4xl cursor-pointer outline-none select-none">
                        {this.state.navigationOpen ? "Close" : "Menu"}
                    </span>
                </p>

                {/* desktop navigation */}
                <span className="menu-btn hidden md:block md:absolute top-0 right-0 mr-10 mt-5 outline-none" onClick={ this.toggleState }>
                    <img src={menuIcon}></img>
                    <span className="font-extrabold absolute text-secondary text-3xl cursor-pointer outline-none select-none">
                        Menu
                    </span>
                </span>    
            </span>
        );
    }
}

export default Navigation;
