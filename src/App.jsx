
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import { useState } from 'react';
// import './App.css';
// import Navbar from './Components/Navbar/Navbar';
// import Page_1 from './Components/Page_1/Page_1';
// import Page_2 from './Components/Page_2/Page_2';
// import { GiSelfLove } from "react-icons/gi";
// import { MdOutlineCancel } from "react-icons/md";

// function App() {
//   const [bidItems, setBidItems] = useState([]);
//   const [favoriteIds, setFavoriteIds] = useState([]);
//   const [totalBid, setTotalBid] = useState(0);

//   const handleBid = (item) => {
//     if (!favoriteIds.includes(item.id)) {
//       setBidItems([...bidItems, item]);
//       setFavoriteIds([...favoriteIds, item.id]);
//       setTotalBid(prev => prev + Number(item.currentBidPrice));
//       toast.success("Item Added to your Favorite Lists", {
//         position: "top-right",
//         autoClose: 3000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//       });
//     }
//   };

//   const handleRemove = (id, price) => {
//     setBidItems(bidItems.filter(item => item.id !== id));
//     setFavoriteIds(favoriteIds.filter(favId => favId !== id));
//     setTotalBid(prev => Math.max(0, prev - Number(price)));
//   };

//   return (
//     <>
//       <ToastContainer />
//       <Navbar />
//       <Page_1 />
//       <div className="main flex bg-[#F0F8FF] justify-between">
//         <div className="left-side">
//           <Page_2
//             handleBid={handleBid}
//             handlePrice={() => {}}
//             onHide={() => {}}
//             favoriteIds={favoriteIds}
//           />
//         </div>

//         <div className="right-side">
//           <div className="mr-3 mt-29.5 bg-white p-7 rounded-2xl">
//             <div className="fav flex items-center gap-2 border-b-1 border-[#E0E0E0] p-2">
//               <GiSelfLove size={20} />
//               <p>Favorite Items</p>
//             </div>

//             <div className="no p-2 text-center">
//               {bidItems.length === 0 ? (
//                 <>
//                   <h2>No favorites yet</h2>
//                   <p>
//                     Click the heart icon on any item <br /> to add it to your favorites
//                   </p>
//                 </>
//               ) : (
//                 bidItems.map(item => (
//                   <div
//                     key={item.id}
//                     className="flex border-b-1 border-[#E0E0E0] pb-3 pt-3 items-center"
//                   >
//                     <img width={45} src={item.image} alt={item.title} />
//                     <div className="ml-2">
//                       <p className='text-sm w-[150px]'>{item.title}</p>
//                       <div className='flex gap-10 ml-5 mt-3'>
//                         <p>${item.currentBidPrice}</p>
//                         <p>Bids: {item.bidsCount}</p>
//                       </div>
//                     </div>
//                     <div
//                       onClick={() => handleRemove(item.id, item.currentBidPrice)}
//                       style={{ cursor: 'pointer', marginLeft: 'auto' }}
//                     >
//                       <MdOutlineCancel />
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>

//             <div className="total flex items-center gap-10 mt-2">
//               <h3>Total bids Amount</h3>
//               <p>${totalBid.toFixed(2)}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;




import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Page_1 from './Components/Page_1/Page_1';
import Page_2 from './Components/Page_2/Page_2';
import { GiSelfLove } from "react-icons/gi";
import { MdOutlineCancel } from "react-icons/md";

function App() {
  const [bidItems, setBidItems] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [totalBid, setTotalBid] = useState(0);

  const handleBid = (item) => {
    if (!favoriteIds.includes(item.id)) {
      setBidItems([...bidItems, item]);
      setFavoriteIds([...favoriteIds, item.id]);
      setTotalBid(prev => prev + Number(item.currentBidPrice));
      toast.success("Item Added to your Favorite Lists", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  const handleRemove = (id, price) => {
    const removedItem = bidItems.find(item => item.id === id);
    setBidItems(bidItems.filter(item => item.id !== id));
    setFavoriteIds(favoriteIds.filter(favId => favId !== id));
    setTotalBid(prev => Math.max(0, prev - Number(price)));
    
    toast.success(`"${removedItem.title}" Removed From Favorites!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  return (
    <>
      <ToastContainer />
      <Navbar />
      <Page_1 />
      <div className="main flex bg-[#F0F8FF] justify-between">
        <div className="left-side">
          <Page_2
            handleBid={handleBid}
            handlePrice={() => {}}
            onHide={() => {}}
            favoriteIds={favoriteIds}
          />
        </div>
        <div className="right-side">
          <div className="mr-3 mt-29.5 bg-white p-7 rounded-2xl">
            <div className="fav flex items-center gap-2 border-b-1 border-[#E0E0E0] p-2">
              <GiSelfLove size={20} />
              <p>Favorite Items</p>
            </div>
            <div className="no p-2 text-center">
              {bidItems.length === 0 ? (
                <>
                  <h2>No favorites yet</h2>
                  <p>Click the heart icon on any item <br /> to add it to your favorites</p>
                </>
              ) : (
                bidItems.map(item => (
                  <div key={item.id} className="flex border-b-1 border-[#E0E0E0] pb-3 pt-3 items-center">
                    <img width={45} src={item.image} alt={item.title} />
                    <div className="ml-2">
                      <p className='text-sm w-[150px]'>{item.title}</p>
                      <div className='flex gap-10 ml-5 mt-3'>
                        <p>${item.currentBidPrice}</p>
                        <p>Bids: {item.bidsCount}</p>
                      </div>
                    </div>
                    <div 
                      onClick={() => handleRemove(item.id, item.currentBidPrice)} 
                      style={{ cursor: 'pointer', marginLeft: 'auto' }}
                    >
                      <MdOutlineCancel />
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="total flex items-center gap-10 mt-2">
              <h3>Total Bids Amount</h3>
              <p>${totalBid.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;