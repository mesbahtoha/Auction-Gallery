import React from "react";
import myImg from './Image/myImg.png'
import './Footer.css';

const Footer = () => {

    return(
        <div className="foot">
            <img width={250} src={myImg} alt="" />
            <div className="flex gap-5 a">
                <p>Bid.</p>
                <p>Win.</p>
                <p>Own.</p>
            </div>
            <div className="flex gap-3 b">
                <p>Home</p>
                <p>Auctions</p>
                <p>Categories</p>
                <p>How to works</p>
            </div>
            <p className="c">© 2025 AuctionHub. All rights reserved.</p>
        </div>
    )
}

export default Footer;