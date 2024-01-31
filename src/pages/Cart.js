
import { useNavigate } from 'react-router-dom';
import backArrow from '../assets/icons/Combined Shape(1).png';
import { Modal, Button, message, Checkbox } from 'antd';
import React, { useEffect, useState } from 'react';
import axiosClient from '../utils/axiosClient';
import CartItem from '../components/CartItem';
import helpline from '../assets/icons/Group 38240.png';

const Cart = () => {
  const navigate = useNavigate();
  const [redeem, setRedeem] = useState(false);
  const [userCart, setUserCart] = useState([]);
  const [totalPoint, setTotalPoint] = useState(0);
  const [isAbleToCheckout, setIsAbleToCheckout] = useState(false);
  const [cartsSummaryErrors, setCartsSummaryErrors] = useState([]);
  const [selectedCarts, setSelectedCarts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [forceRenderKey, setForceRenderKey] = useState(0);
  const localtoken = localStorage.getItem('user-token');

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get('/carts/summary')
        .then((result) => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) &&
              setUserCart(result.data.data.cartItems);

            (result.data.data.isAbleToCheckout !== undefined ||
              result.data.data.isAbleToCheckout !== null) &&
              setIsAbleToCheckout(result.data.data.isAbleToCheckout);

            setTotalPoint(result.data.data.totalPoints || 0);

            Array.isArray(result.data.data.cartsSummaryErrors) &&
              setCartsSummaryErrors(result.data.data.cartsSummaryErrors);

            Array.isArray(result.data.data.selectedCarts) &&
              setSelectedCarts(result.data.data.selectedCarts);
          } else {
            console.error('result: ', result);
          }
        })
        .catch((err) => {
          console.error('fetchuserCartSummary: ', err);
          message.error(err?.message || 'Error occur on fetching carts');
        });
    };
    fetchuserCartSummary()
  }, [forceRenderKey])

  const productCarts = userCart.filter(
    (_cart) => _cart?.shopItem?.reward?.type === 'PRODUCT'
  );

  const voucherCarts = userCart.filter(
    (_cart) => _cart?.shopItem?.reward?.type === 'VOUCHER'
  );

  const handleConfirm = () => {
    setIsLoading(true);

    axiosClient
      .post('/orders', {
        currency: 'WALLET',
        total: totalPoint,
        type: 'WALLET_SHOP',
      })
      .then((result) => {
        if (result?.data?.data) {
          console.log('result: ', result?.data?.data);

          setRedeem(true);
          // navigate('/cartSuccess');
        } else {
          console.error('result: ', result);
        }
      })
      .catch((err) => {
        console.error('fetchUserCartsSummary: ', err);
        message.error(err.message)
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div id="cart-page" className='px-3'>
      <div className="d-flex mt-5" style={{ alignItems: 'center' }}>
        <img style={{ marginRight: 'auto' }} onClick={() => navigate(-1)} src={backArrow} className="fit-contain" alt="" />
        <h2 style={{ marginRight: 'auto' }} className="bauhaus">Cart</h2>
      </div>
      <div className="fixed-whatsapp" style={{ top: '35%' }}>
        <a href="https://wa.me/+60;132687861" target="_blank">
          <img
            src={helpline}
            alt="whatsapp"
            style={{ objectFit: "contain", height: "4rem" }}
          />
        </a>
      </div>
      <div className="mt-2">
        {userCart && userCart.length ? (
          <>
            {/* VOUCHER CART ITEMS */}
            <div style={{ marginBottom: '10%' }}>
              {React.Children.toArray(
                voucherCarts.map((item) => <CartItem setForceRenderKey={setForceRenderKey} setUserCart={setUserCart} setIsLoading={setIsLoading} forceRenderKey={forceRenderKey} data={item} />)
              )}
            </div>
            {/* PRODUCT CART ITEMS */}
            <div style={{ marginBottom: '10%' }}>
              {React.Children.toArray(
                productCarts.map((item) => <CartItem setForceRenderKey={setForceRenderKey} setUserCart={setUserCart} setIsLoading={setIsLoading} forceRenderKey={forceRenderKey} data={item} />)
              )}
            </div>

            {/* TOTAL AND POINT */}
            <div>
              <div
                style={{ display: 'flex', justifyContent: 'space-between' }}
                className="mt-3"
              >
                <div>
                  <p style={{ fontSize: '20px', fontWeight: '300' }}>Total: </p>
                </div>
                <div>
                  <p style={{ fontSize: '20px', fontWeight: '700' }}>
                    {totalPoint} Points
                  </p>
                </div>
              </div>
            </div>

            {/* SHOW CARTS ERROR IF ANY */}
            {cartsSummaryErrors.length > 0 &&
              React.Children.toArray(
                cartsSummaryErrors.map((_err) => (
                  <p
                    style={{
                      color: 'red',
                      textAlign: 'center',
                      marginTop: '10px',
                    }}
                  >
                    {_err}
                  </p>
                ))
              )}

            {/* CHECKOUT */}
            <div className="mt-5">
              <Button
                disabled={!isAbleToCheckout}
                className='landing-btn'
                onClick={handleConfirm}
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        ) : (
          <div style={{ paddingTop: '120px' }}>
            <h1 className="t-orange text-center mt-2" style={{ fontSize: '25px' }}>
              Your Cart is Currently Empty
            </h1>
            <p className="text-center mt-2 ml-3 mr-3 fontSize-16">
              Before proceeding to the checkout page, ensure you have added
              eveything you need in this cart.
            </p>
            <div
              className="mt-5"
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <Button
                style={{
                  backgroundColor: '#f66522',
                  border: 'none',
                  color: 'white',
                  height: '45px',
                  width: '70%',
                  fontWeight: '700',
                }}
                onClick={() => navigate('/pointshop')}
              >
                Return to Point Shop
              </Button>
            </div>
          </div>
        )}
      </div>
      <Modal
        open={redeem}
        cancelButtonProps={{ style: { display: 'none' } }}
        okButtonProps={{ style: { display: 'none' } }}
        centered
        closable={false}
        onCancel={() => setRedeem(false)}
      >
        <div className="align-center">
          <h2 className="mt-2">Are you sure?</h2>
          <p className="mt-1 t-grey">Are you sure you want to redeem this reward? Your points will be deducted once details confirmation are done. </p>
          <Button onClick={() => setRedeem(false)} className="border-btn" style={{ width: '40%', borderRadius: '12px', fontWeight: '700' }}>Cancel</Button>
          <Button onClick={() => {
            setRedeem(false)
            navigate('/success')
          }}
            style={{ fontWeight: '700', width: '40%', borderRadius: '12px' }} className="ml-2 landing-btn">
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default Cart;