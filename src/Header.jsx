import React from "react"


function Header() {
    return (
        <div className='li'>
            <div className="logo"><img src='/logo.png' height={40} width={50} /></div>
            <h3>MEN</h3>
            <h3>WOMEN</h3>
            <h3>KIDS</h3>
            <h3>BEAUTY</h3>
            <h3>STUDIO</h3>
            <input type="text" placeholder='Search for products,brand and more' />
            <div className="logo123">
                <div className="logo1"><img src='/logo1.webp' alt="" /><h6>profile</h6></div>
                <div className="logo2"><img src='logo2.png' alt="" /><h6>wishlist</h6></div>
                <div className="logo3"> <img src='logo3.png' alt="" /><h6>bag</h6></div>
            </div>
        </div>
    )
}

export default Header