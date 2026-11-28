
import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Products from "../Components/Products";

const Routings = () => {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    return (
        <div>

            <Navbar setSearch={setSearch} />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Products
                            search={search}
                            category={category}
                            setCategory={setCategory}
                        />
                    }
                />
            </Routes>

        </div>
    );
};

export default Routings;
