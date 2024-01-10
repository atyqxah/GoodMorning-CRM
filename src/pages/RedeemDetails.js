import { Button, Modal, Rate, message } from 'antd';
import React, { useEffect, useState } from 'react';
import {
  redirect,
  useNavigate,
  useParams,
  useLocation
} from 'react-router-dom';
import BottomBar from '../components/BottomBar';
import backArrow from '../assets/icons/Combined Shape(1).png'
import clipboard from '../assets/icons/copy.png';

// import SubHeader from '../../components/SubHeader';
// import Whatsapp from '../../components/Whatsapp';
// import axiosClient from '../../utils/axiosClient';
// import delivery from '../../images/Haleon/delivery.svg';
// import star from '../../images/Haleon/star.png';

const RedeemDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [showMsg, setShowMsg] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState('Product');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [shopItem, setShopItem] = useState(null)

  // const getShopItem = (_id) => {
  //   axiosClient
  //     .get('/shop-items/' + _id)
  //     .then((res) => {
  //       if (res?.data?.data) {
  //         setShopItem(res.data.data);
  //       }
  //     })
  //     .catch((err) => {
  //       console.error('getShopItem: ', err);
  //       redirect('/pointshop');
  //     });
  // };

  // useEffect(() => {
  //   if (id) {
  //     getShopItem(id);
  //   } else {
  //     navigate('/pointshop');
  //   }

  //   // dispatch(checkUserSession({ token: localtoken }));
  // }, [id]);


  // const handleAddToCart = () => {
  //   // Prevent multiple clicks while the action is processing
  //   if (isAddingToCart) {
  //     return;
  //   }

  //   const params = {
  //     shopItemId: shopItem.id,
  //     qty: 1,
  //   };

  //   axiosClient
  //     .post('/carts', params)
  //     .then((res) => {
  //       setShowMsg(true);
  //       setTimeout(() => {
  //         setShowMsg(false);

  //         setTimeout(() => {
  //           navigate('/cartInfo');
  //         }, 500);
  //       }, 1000);
  //     })
  //     .catch((err) => {
  //       console.error('handleAddToCart: ', err);
  //       message.error(err?.message || 'Error occur on add to cart.');
  //     }).finally(() => setIsAddingToCart(false))

  // };

  // const handleToggleType = (newType) => {
  //   setType(newType);
  // };

  // // obtain the average rating for each physical item
  // const calculateAverageRating = () => {
  //   if (shopItem && shopItem?.itemReview?.length > 0) {
  //     const totalRating = shopItem.itemReview.reduce(
  //       (acc, item) => acc + item.rating,
  //       0
  //     );

  //     return totalRating / shopItem.itemReview.length;
  //   }

  //   return 0;
  // };

  // const stockBalance =
  //   shopItem?.reward?.qtyMax - shopItem?.reward?.qtyUsed;
  // const isOutOfStock = stockBalance <= 0 ? true : false;

  return (
    <div>
      <div
      // className="mt-3"
      >
        <div style={{ paddingTop: '80px' }}>
          <img className='d-block ml-4 cursor-pointer' onClick={() => navigate(-1)} src={backArrow} alt="" />
          <img
            className='fit-contain'
            src={location?.state?.image}
            alt=""
            style={{ width: '200px' }}
          />
        </div>
      </div>

      <div className="px-2" style={{
        paddingBottom: '50px'
      }}>
        <div>
          <p style={{ fontSize: '24px', fontWeight: '700' }}>
            {shopItem?.name}
          </p>
        </div>
        <h1
          // className="mt-2"
          style={{ fontSize: '24px' }}
        >
          RM{location?.state?.value} {location?.state?.type}
        </h1>

        <div className="mt-1">
          <div className='d-flex pr-1 pb-1 justify-content-between' style={{ boxShadow: "0px 4px 4.300000190734863px 0px rgba(0, 0, 0, 0.1)", borderRadius: '5px' }}>
            <div>
              <p
                className='t-lgrey xs-t'
                style={{
                  fontWeight: '600',
                }}
              // onClick={() => handleToggleType('Product')}
              >
                Expires On
              </p>
              <p style={{ marginLeft: '8px' }}>March 23</p>
            </div>
            <div
              style={{ margin: "auto 0", width: '40%' }}
            >
              <div
                className="px-1 py-1 center-content cursor-pointer t-white"
                style={{
                  backgroundColor: "#fe5000",
                  borderRadius: "8px",
                }}
                onClick={() => {
                  if (location?.state?.type !== "sPay") {
                    navigator.clipboard.writeText(location?.state?.code);
                    // setCopyModal(true)
                    // setTimeout(() => {
                    //   setCopyModal(false);
                    // }, 3000);
                  }
                }}
              >
                {location?.state?.type === "sPay" ?
                  location?.state?.sPayFullName &&
                    location?.state?.sPayIC &&
                    location?.state?.sPayMobileNo &&
                    location?.state?.sPayUsername ? <p
                      // onClick={() => {
                      //   navigate('/credits', { state: { amount: location?.state?.amount, reward: location?.state?.type, brand: location.statlocation?.state?.brand } })
                      // }}
                      style={{ marginRight: "5px", fontSize: "14px" }}
                    >
                    View Reward
                  </p> : <p
                    onClick={() => {

                      // if (location?.state?.type === "sPay") setSpay(true);
                    }}
                    style={{ marginRight: "5px", fontSize: "14px" }}
                  >
                    Redeem Now
                  </p>
                  : (
                    <>
                      <p style={{ marginRight: "5px", color: '#feeae0' }}>{location?.state?.code}</p>
                      <img
                        src={clipboard}
                        className="fit-contain"
                        style={{ width: "16px" }}
                        alt=""
                      />
                    </>
                  )}
              </div>
            </div>
          </div>
          {/* {type === 'Product' && ( */}
          <div>
            <h4 className='mt-2 t-grey align-left'>How to Redeem Your Touch 'n Go Reload PIN?</h4>
            <ol
              className='t-grey mt-1 px-2 small-t'
              style={{
                color: '#424242',
                textAlign: 'justify',
                textJustify: 'auto',
                fontWeight: '400',
              }}
            >

              <li className="my-1">
                Click on ‘TNG eWallet Reload PIN' below of the page
                <li className="my-1">Click ‘Reload’</li>
                <li className="my-1">
                  Click ‘eWallet Balance’</li>
                <li className="my-1">
                  Open the Touch 'n Go eWallet Reload PIN App</li>
                <li className="my-1">Key in the TNG eWallet Reload PIN and click ‘Reload Now’</li>
                <li className="my-1">Successfully redeem Touch 'n Go eWallet voucher</li>
              </li>
            </ol>
            <h4 className='t-grey mt-1 align-left'>Terms and Conditions</h4>
            <ul
              className='t-grey px-2 small-t'
              style={{
                color: '#424242',
                textAlign: 'justify',
                textJustify: 'auto',
                fontWeight: '400',
                marginBottom: '60px',
              }}
            >
              <li className="my-1">
                Only ONE (1) Reload PIN Reward can be used per reload.
              </li>
              <li className="my-1">To utilize the Reload Pin, log in on the microsite. At ‘Rewards’, tap on the ‘View Now’ button under your rewards. Then, tap on the copy icon next to the Voucher Code of the respective rewards and follow the steps provided.</li>
              <li className="my-1">
                Used Reload Pin Reward are non-reversible. Once used, the amount is not exchangeable nor refundable for credits, cash or such replacement in part or in full.
              </li>
              <li className="my-1">
                TNG Digital will not in any way contact users for any personal information or account credentials for this Campaign.
              </li>
              <li className="my-1">
                Reload Pin will be expired on 31 May 2023.
              </li>
            </ul>
          </div>
          {/* )} */}
        </div>
      </div>
      <BottomBar />
    </div>
  );
};

export default RedeemDetails;