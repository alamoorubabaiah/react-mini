
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const response = await fetch("https://dummyjson.com/products?limit=50");
        const data = await response.json();
        setProducts(data.products);
    };

    return (
        <div className='container'>
            <h2>Products</h2>
            <div className="row">

                {
                    products.length > 0 ?products.map((prod) => (
                 <div className="col-lg-3 mb-3" key={prod.id}>
                         <Link to={`/product/${prod.id}`} className='text-decoration-none'>
                            <div className="card p-3">
                               <img src={prod.images[0]} alt={prod.title}style={{ width: "100%",height: "200px",objectFit: "contain"}}/>
                                <h6>{prod.title}</h6>
                                <mark style={{width:"100px",backgroundColor:"yellow", textAlign:"center",marginBottom:"10px"}}> ${prod.price}</mark>

                                <button className='btn btn-primary'>Details </button>
                                    </div>
                                </Link>
                            </div>
                        ))
                        :
                        <h6>Loading....</h6>
                }

            </div>
        </div>
    );
};

export default Products;
