import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <div>
   <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link to="/" className="navbar-brand" href="#">
      <img src="https://img.magnific.com/premium-vector/elevate-your-product-packaging-with-expert-logo-design_984027-82864.jpg?semt=ais_hybrid&w=740&q=80" alt="iamge" width='100px' />
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link to='/' className="nav-link active" >Home</Link>

        </li>
        <li className="nav-item">
          <Link to='/' className="nav-link active"  >Product Details</Link>

        </li>
        <li className="nav-item">
          <Link to='/cart' className="nav-link active">Cart</Link>

        </li>

      </ul>
      
    </div>
  </div>
</nav>
   </div>
  )
}

export default Navbar