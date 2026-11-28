
import React from "react";
import Searchbar from "./Searchbar";

const Navbar = ({ setSearch }) => {

    return (
        <nav className="navbar navbar-dark bg-dark p-3">
            <div className="container">

                <a className="navbar-brand">MyShop</a>

                <Searchbar setSearch={setSearch} />

            </div>
        </nav>
    );
};

export default Navbar;
