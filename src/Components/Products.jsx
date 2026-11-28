
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const response = await fetch("https://dummyjson.com/products?limit=50");
        const data = await response.json();
        setProducts(data.products);
    };

    const filteredProducts = [...products]
        .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
        )
        .filter((item) =>
            category === "all" || item.category === category
        )
        .sort((a, b) => {
            if (sort === "low") {
                return a.price - b.price;
            }

            if (sort === "high") {
                return b.price - a.price;
            }

            return 0;
        });

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">Product Listing</h2>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search products by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="row mb-4">


                <div className="col-md-6">
                    <select
                        className="form-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>

                        {[...new Set(products.map((item) => item.category))]
                            .map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                    </select>
                </div>

    
                <div className="col-md-6">
                    <select
                        className="form-select"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="">Sort By Price</option>
                        <option value="low">Low to High</option>
                        <option value="high">High to Low</option>
                    </select>
                </div>

            </div>

       
            <div className="row">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((item) => (

                        <div className="col-md-4 col-lg-3 mb-4" key={item.id}>

                            <div className="card h-100">

                                <img
                                    src={item.thumbnail}
                                    className="card-img-top"
                                    alt={item.title}
                                    style={{ height: "200px", objectFit: "contain" }}
                                />

                                <div className="card-body">

                                    <h5 className="card-title">
                                        {item.title}
                                    </h5>

                                    <p className="card-text">
                                        Category: {item.category}
                                    </p>

                                    <h6>${item.price}</h6>

                                    <Link
                                        to={`/product/${item.id}`}
                                        className="btn btn-primary"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <h3 className="text-center text-danger">
                        No products found
                    </h3>

                )}

            </div>

        </div>
    );
};

export default Products;
