
import React, { useState } from "react";

const Searchbar = ({ setSearch }) => {

    const [input, setInput] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(input);
    };

    return (
        <form className="d-flex" onSubmit={handleSearch}>

            <input
                className="form-control me-2"
                type="search"
                placeholder="Search products..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button className="btn btn-outline-success" type="submit">
                Search
            </button>

        </form>
    );
};

export default Searchbar;
