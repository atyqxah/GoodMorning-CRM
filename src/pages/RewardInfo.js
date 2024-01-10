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

// import SubHeader from '../../components/SubHeader';
// import Whatsapp from '../../components/Whatsapp';
// import axiosClient from '../../utils/axiosClient';
// import delivery from '../../images/Haleon/delivery.svg';
// import star from '../../images/Haleon/star.png';

const RewardInfo = () => {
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
        <div style={{
          paddingBottom: '10px', paddingTop: '80px'
        }}>
          <img className='d-block ml-4 cursor-pointer' onClick={() => navigate(-1)} src={backArrow} alt="" />
          <img
            className='fit-contain'
            src={location?.state?.image}
            alt=""
            style={{ width: '200px' }}
          />
        </div>
      </div>

      <div className="px-2 pt-2 mt-2" style={{
        paddingBottom: '50px', boxShadow: ' 0px 0px 4px 0px rgba(0, 0, 0, 0.25)',
      }}>
        <div>
          <p style={{ fontSize: '24px', fontWeight: '700' }}>
            {shopItem?.name}
          </p>
        </div>
        <h1
          className="mt-2 align-left"
          style={{ fontSize: '24px' }}
        >
          {location?.state?.name
            ? location.state.name
            : 'No description for now'}
        </h1>

        <div className="mt-1">
          <div style={{ justifyContent: 'space-between', display: 'flex' }}>
            <div>
              <p
                style={{
                  color: type === 'Product' ? 'black' : '#777',
                  fontWeight: '600',
                }}
                className="fontSize-16"
              // onClick={() => handleToggleType('Product')}
              >
                Product Information
              </p>
            </div>
            <p
              style={{ fontWeight: '500' }}
              className="montserrat t-lgrey"
            // onClick={() => handleToggleType('TNC')}
            >
              T&C
            </p>
          </div>
          {type === 'Product' && (
            <div>
              <ol
                className='t-grey'
                style={{
                  color: '#424242',
                  padding: '0 20px',
                  fontSize: '14px',
                  textAlign: 'justify',
                  textJustify: 'auto',
                  fontWeight: '400',
                  marginBottom: '60px',
                }}
              >
                <li className="my-1">
                  Go to your shopping cart and select your purchases to "Check
                  Out".
                </li>
                <li className="my-1">At the Checkout page.</li>
                <li className="my-1">
                  Enter your promotion code on the Gift Card in the "Enter
                  Voucher Code" field and tap on the "Apply" button to redeem
                  your Gift Card.
                </li>
                <li className="my-1">
                  Once applied, continue to check out by tapping on the "Proceed
                  to Checkout" button for the website or "Place Order" button
                  for the app to continue the payment and complete the purchase.
                </li>
              </ol>
            </div>
          )}
        </div>
      </div>

      <div className="add-to-cart-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '20px',
          }}
        >
          <div className="ml-3">
            <span className='bauhaus font-weight-bold' style={{ fontSize: '48px' }}>
              {location?.state?.points}
            </span>
            <span
              className='bauhaus'
              style={{
                fontWeight: 'none',
                marginLeft: '5px',
                fontSize: '24px',
              }}
            >
              pts
            </span>
          </div>
          <div className="mr-2 mt-1">
            <Button
              style={{
                height: '40px',
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '5px',
                fontWeight: '500',
              }}
              className="align-center t-orange"
            // onClick={() => {
            //   setIsAddingToCart(true);
            //   handleAddToCart();
            // }}
            >
              Add To Cart
            </Button>
          </div>
        </div>
      </div>
      {/* <div className="add-to-cart-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '20px',
          }}
        >
          <div className="ml-3">
            <span style={{ fontSize: '48px', fontWeight: '700' }}>
              {location?.state?.points}
            </span>
            <span
              style={{
                fontWeight: 'none',
                marginLeft: '5px',
                fontSize: '24px',
              }}
            >
              pts
            </span>
          </div>
          <div className="mr-2">
            <Button
              style={{
                backgroundColor: '#30E700',
                border: 'none',
                borderRadius: '5px',
                fontWeight: '500',
              }}
              className="fontSize-16 text-center"
              disabled
            >
              Out Of Stock
            </Button>
          </div>
        </div>
      </div> */}
      {/* // )} */}

      {showMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: '170px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '8px 20px',
            backgroundColor: '#ABEA9A',
            color: '#2B7218',
            borderRadius: '22px',
            boxShadow: '0px 2px 12px 0px rgba(0, 0, 0, 0.12)',
            textAlign: 'center',
          }}
          className="add-to-cart-width"
        >
          Added to cart successfully!
        </div>
      )}
      <BottomBar />
    </div>
  );
};

export default RewardInfo;