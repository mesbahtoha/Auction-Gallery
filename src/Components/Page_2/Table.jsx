
import React from "react";
import './Page_2.css';
import { GiSelfLove } from "react-icons/gi";
import { FaHeart } from 'react-icons/fa';

const Table = ({ item, handleBid, onHide, handlePrice, isLoved }) => {
  const handleClick = () => {
    handleBid(item);
    onHide();
    handlePrice(item.currentBidPrice);
  };

  return (
    <div className="flex items-center justify-between border-b border-[#E0E0E0] p-2">
      <img className="mt-5" src={item.image} width={50} alt="" />
      <h1 className="w-[50%] ml-[-50px] mt-5">{item.title}</h1>
      <h2 className="mt-5 ml-[-50px] text-sm">${item.currentBidPrice}</h2>
      <h2 className="mt-5 text-sm">{item.timeLeft}</h2>
      <div className="mt-5 love">
        {isLoved ? (
          <FaHeart
            className="love"
            style={{
              fontSize: '22px',
              color: 'red',
              pointerEvents: 'none',
            }}
          />
        ) : (
          <GiSelfLove
            onClick={handleClick}
            style={{
              fontSize: '22px',
              color: 'rgb(14, 41, 84)',
              cursor: 'pointer',
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Table;
