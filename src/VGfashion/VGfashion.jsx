
import React, { useState, useContext } from "react";
import { CartProvider, CartContext } from "./CartContext";

import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useNavigate
} from "react-router-dom";

import { FaSearch } from "react-icons/fa";
import "./VGfashion.css";

// Main Pages
import Home from "./Home.jsx";
import Men from "./Men.jsx";
import Women from "./Women.jsx";
import Kids from "./Kids.jsx";
import Offers from "./Offers.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";

// Men's Categories
import Tshirt from "./T-shirt.jsx";
import Shirts from "./Shirts.jsx";
import Jeans from "./Jeans.jsx";
import Jackets from "./Jackets.jsx";
import Tracksuits from "./Tracksuits.jsx";

// Women's Categories
import Dresses from "./Dresses.jsx";
import Tops from "./Tops.jsx";
import WJeans from "./WJeans.jsx";
import Kurtis from "./Kurtis.jsx";
import Ethnic from "./Ethnic.jsx";

// Kids Categories
import Boys from "./Boys.jsx";
import Girls from "./Girls.jsx";
import Winterjackets from "./Winterjackets.jsx";

// Other Pages
import Search from "./Search.jsx";
import Login from "./Login.jsx";
import Addtocart from "./Addtocart.jsx";

// Category Data
const menCategories = [
    { name: "T-shirt", path: "/T-shirt" },
    { name: "Shirts", path: "/Shirts" },
    { name: "Jeans", path: "/Jeans" },
    { name: "Jackets", path: "/Jackets" },
    { name: "Tracksuits", path: "/Tracksuits" }
];

const womenCategories = [
    { name: "Dresses", path: "/Dresses" },
    { name: "Tops", path: "/Tops" },
    { name: "WJeans", path: "/WJeans" },
    { name: "Kurtis", path: "/Kurtis" },
    { name: "Ethnic", path: "/Ethnic" }
];

const kidsCategories = [
    { name: "Boys", path: "/Boys" },
    { name: "Girls", path: "/Girls" },
    { name: "Winter-Jackets", path: "/Winterjackets" }
];

// Popular Searches
const popularSearch = [
    "short kurti",
    "saree",
    "kurti",
    "tshirt",
    "top for women",
    "top",
    "water bottle",
    "kurti set",
    "palazzo",
    "cotton saree",
    "tshirt for women",
    "jacket",
    "pent",
    "jeans",
    "pent for women",
    "jeans for women"
];

// Search Box Component
function Searchbox() {

    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (item = search) => {

        const value = item.trim();

        if (value !== "") {
            navigate(`/Search?q=${encodeURIComponent(value)}`);
            setSearch("");
        }
    };

    return (
        <div className="search-area">

            <div className="search-container">

                <input
                    type="text"
                    placeholder="Search Clothes...."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch();
                        }
                    }}
                />

                <button
                    className="search-btn"
                    onClick={() => handleSearch()}
                    aria-label="Search"
                >
                    <FaSearch />
                </button>

            </div>

            <div className="popular-searches">

                <h4>Popular Searches</h4>

                {popularSearch.map((item) => (
                    <button
                        key={item}
                        onClick={() => handleSearch(item)}
                    >
                        {item}
                    </button>
                ))}

            </div>

        </div>
    );
}

// Reusable Category List
function CategoryList({ categories }) {

    return (
        <ul>
            {categories.map((item) => (
                <li key={item.path}>
                    <Link
                        to={item.path}
                        className="category-link"
                    >
                        {item.name}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

// Header Component
function Header() {

    const { cart } = useContext(CartContext);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <div className="header">

            <div className="header1">

                <h2>VG</h2>
                <h3>Fashion</h3>

                <div className="header2">

                    <div className="menu-header">

                        {/* Navigation Menu */}
                        <div className="menu-header1">

                            <Link className="Link" to="/">Home</Link>
                            <Link className="Link" to="/Men">Men</Link>
                            <Link className="Link" to="/Women">Women</Link>
                            <Link className="Link" to="/Kids">Kids</Link>
                            <Link className="Link" to="/Offers">Offers</Link>
                            <Link className="Link" to="/About">About</Link>
                            <Link className="Link" to="/Contact">Contact</Link>

                        </div>

                        {/* Search Box */}
                        <Searchbox />

                        {/* User and Cart */}
                        <div className="header-option">

                            <Link to="/Login">
                                <img
                                    className="png"
                                    src="/user.png"
                                    alt="User"
                                />
                            </Link>

                            <Link to="/Addtocart" className="cart-link">

                                <img
                                    className="png2"
                                    src="/cart.png"
                                    alt="Cart"
                                />

                                {cartCount > 0 && (
                                    <span className="cart-count">
                                        {cartCount}
                                    </span>
                                )}

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

// Sidebar Component
function Sidebar() {

    return (
        <>

            {/* Men's Categories */}
            <div className="categories">

                <br />

                <h1>Categories</h1>

                <img src="/minimen.png" alt="Men" />

                <h2>Men's Wear</h2>

                <CategoryList categories={menCategories} />

            </div>

            {/* Women's and Kids Categories */}
            <div className="categories-section">

                {/* Women's Categories */}
                <div className="categories1">

                    <img src="/female.jpg" alt="Women" />

                    <h2>Women's Wear</h2>

                    <CategoryList categories={womenCategories} />

                </div>

                {/* Kids Categories */}
                <div className="categories2">

                    <img
                        className="jac"
                        src="/kids.png"
                        alt="Kids"
                    />

                    <h2>Kids</h2>

                    <CategoryList categories={kidsCategories} />

                    <img
                        className="jac1"
                        src="/jackets.png"
                        alt="Winter Jackets"
                    />

                </div>

            </div>

        </>
    );
}

// Main Application
function VGfashion() {

    return (
        <CartProvider>

            <BrowserRouter>

                {/* Header */}
                <Header />

                {/* Main Container */}
                <div className="maincontainer">

                    <div className="container">

                        <div className="container1">

                            <div className="userpage">

                                {/* All Routes */}
                                <Routes>

                                    {/* Main Pages */}
                                    <Route path="/" element={<Home />} />
                                    <Route path="/Men" element={<Men />} />
                                    <Route path="/Women" element={<Women />} />
                                    <Route path="/Kids" element={<Kids />} />
                                    <Route path="/Offers" element={<Offers />} />
                                    <Route path="/About" element={<About />} />
                                    <Route path="/Contact" element={<Contact />} />

                                    {/* Men's Categories */}
                                    <Route path="/T-shirt" element={<Tshirt />} />
                                    <Route path="/Shirts" element={<Shirts />} />
                                    <Route path="/Jeans" element={<Jeans />} />
                                    <Route path="/Jackets" element={<Jackets />} />
                                    <Route path="/Tracksuits" element={<Tracksuits />} />

                                    {/* Women's Categories */}
                                    <Route path="/Dresses" element={<Dresses />} />
                                    <Route path="/Tops" element={<Tops />} />
                                    <Route path="/WJeans" element={<WJeans />} />
                                    <Route path="/Kurtis" element={<Kurtis />} />
                                    <Route path="/Ethnic" element={<Ethnic />} />

                                    {/* Kids Categories */}
                                    <Route path="/Boys" element={<Boys />} />
                                    <Route path="/Girls" element={<Girls />} />
                                    <Route path="/Winterjackets" element={<Winterjackets />} />

                                    {/* Search */}
                                    <Route path="/Search" element={<Search />} />

                                    {/* Login */}
                                    <Route path="/Login" element={<Login />} />

                                    {/* Cart */}
                                    <Route path="/Addtocart" element={<Addtocart />} />

                                    {/* Page Not Found */}
                                    <Route
                                        path="*"
                                        element={<h2>Page Not Found</h2>}
                                    />

                                </Routes>

                                {/* Sidebar */}
                                <Sidebar />

                            </div>

                        </div>

                    </div>

                </div>

            </BrowserRouter>

        </CartProvider>
    );
}

export default VGfashion;
