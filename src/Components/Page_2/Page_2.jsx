

import React, { useEffect, useState } from "react";
import './Page_2.css';
import Table from "./Table";

const Page_2 = ({ handleBid, onHide, handlePrice, favoriteIds }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("items.json")
      .then(response => response.json())
      .then(data => setItems(data));
  }, []);

  return (
    <div className="alam mt-10 ml-5" style={{ fontFamily: 'Sora, sans-serif' }}>
      <h3>Active Auctions</h3>
      <p className="mt-1">Discover and bid on extraordinary items</p>

      <div className="mesbah bg-white">
        <div className="flex justify-between border-b border-[#E0E0E0] p-4">
          <p>Items</p>
          <p className="invisible">Current Bid</p>
          <p className="invisible">Time Left</p>
          <p className="invisible">Current Bid</p>
          <p>Current Bid</p>
          <p>Time Left</p>
          <p>Bid Now</p>
        </div>

        {items.map(item => (
          <Table
            key={item.id}
            item={item}
            handleBid={handleBid}
            onHide={onHide}
            handlePrice={handlePrice}
            isLoved={favoriteIds.includes(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Page_2;
