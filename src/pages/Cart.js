
import { useNavigate } from 'react-router-dom';
import backArrow from '../assets/icons/Combined Shape(1).png';
import { Modal, Button, message, Checkbox } from 'antd';
import React, { useEffect, useState } from 'react';
import axiosClient from '../utils/axiosClient';
import closeBtn from '../assets/icons/Frame 2608321.png'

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

  console.log(userCart)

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
  }, [])

  const handleIncrement = (item) => {
    updateCart({
      cartId: item.id,
      qty: item.qty + 1,
    });
    setForceRenderKey((prev) => prev + 1);
  };

  const updateCart = (_params) => {
    setIsLoading(true);

    axiosClient
      .put('/carts', _params)
      .then((result) => {
        message.success('Succesfully Update');
        setForceRenderKey((prev) => prev + 1);
      })
      .catch((err) => {
        console.error('updateCart: ', err);
        message.error(
          err?.response?.data?.message || 'Error occur on update cart'
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleDecrement = (item) => {
    if (item.qty <= 1) {
      if (window.confirm('Remove Cart?')) {
        updateCart({
          cartId: item.id,
          qty: item.qty - 1,
        });
      }
    } else {
      updateCart({
        cartId: item.id,
        qty: item.qty - 1,
      });
    }
    setForceRenderKey((prev) => prev + 1);
  };

  const handleDeleteCart = (_cartId) => {
    if (window.confirm('Remove item from cart?')) {
      setIsLoading(true);

      axiosClient
        .delete('/carts/' + _cartId)
        .then((result) => {
          setUserCart((prev) => prev.filter((_s) => _s.id !== _cartId));
          message.success('Succesfully removed');
          setForceRenderKey((prev) => prev + 1);
        })
        .catch((err) => {
          console.error('handleDeleteCart: ', err);
          message.error(err?.message || 'Error occur on removing cart');
        })
        .finally(() => {
          setIsLoading(false);
          setForceRenderKey((prev) => prev + 1);
        });
    }
  };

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
        // setErrorMsg(err?.message || 'Error occur on creating order');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const CartItem = ({ data: _cartItem }) => {
    return (
      <div>
        <div
          style={{
            borderRadius: '6px',
            backgroundColor: '#FFF',
            width: '100%',
            boxShadow: '0px 1px 10px 0px rgba(0, 0, 0, 0.12)',
            marginTop: '5%',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'left',
              gap: '10px',
            }}
          >
            <div
              style={{
                opacity: _cartItem.cartError ? '0.5' : '1',
                display: 'flex',
                alignItems: 'center',
                marginLeft: '10px',
                justifyContent: 'left',
              }}
            >
              <Checkbox
                onChange={(e) => {
                  updateCart({
                    cartId: _cartItem.id,
                    isSelected: !_cartItem.isSelected,
                  });
                }}
                checked={_cartItem.isSelected}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'left',
                alignItems: 'center',
                marginTop: '13px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  width: '100px',
                  height: '70px',
                }}
                className="ml-1"
              >
                <img
                  src={_cartItem?.shopItem?.reward?.imageUrl}
                  alt=""
                  style={{
                    width: '70%',
                    objectFit: 'contain',
                  }}
                />
              </div>
              <div
                style={{
                  lineHeight: '30px',
                }}
                className="ml-2 align-left full-width"
              >
                <p
                  style={{
                    fontWeight: '600',
                    fontSize: '16px',
                  }}
                >
                  {_cartItem?.shopItem?.name}
                </p>
                <p
                  style={{
                    fontWeight: '',
                    fontSize: '16px',
                  }}
                >
                  <b style={{ fontSize: '18px' }}>
                    {_cartItem?.shopItem?.priceValue}
                  </b>{' '}
                  pts
                </p>
                {_cartItem?.cartError && (
                  <p style={{ color: 'red' }}>{_cartItem?.cartError}</p>
                )}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'right',
              paddingBottom: '10px'

            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'right',
                alignItems: 'center',
              }}
              className="mr-2"
            >
              <button
                onClick={() => handleDecrement(_cartItem)}
                className="adjust-quantity-btn"
              >
                -
              </button>

              <input
                disabled
                className='t-blk'
                // type="number"
                value={_cartItem.qty}
                style={{
                  width: '10%',
                  textAlign: 'center',
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '16px',
                }}
              />
              <button
                onClick={() => handleIncrement(_cartItem)}
                className="adjust-quantity-btn"
              >
                +
              </button>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: '-15px',
              right: '-15px',
              margin: '5px',
            }}
            onClick={() => handleDeleteCart(_cartItem.id)}
          >
            <img
              src={closeBtn}
              alt=""
              style={{
                borderRadius: '50px',
                background: 'rgba(236, 236, 236, 0.80)',
                width: '20px',
                border: '3px solid rgba(236, 236, 236, 0.80)',
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="cart-page" className='px-3'>
      <div className="d-flex mt-5" style={{ alignItems: 'center' }}>
        <img style={{ marginRight: 'auto' }} onClick={() => navigate(-1)} src={backArrow} className="fit-contain" alt="" />
        <h2 style={{ marginRight: 'auto' }} className="bauhaus">Cart</h2>
      </div>
      <div className="mt-2">
        {userCart && userCart.length ? (
          <>
            {/* VOUCHER CART ITEMS */}
            <div style={{ marginBottom: '10%' }}>
              {React.Children.toArray(
                voucherCarts.map((item) => <CartItem data={item} />)
              )}
            </div>
            {/* PRODUCT CART ITEMS */}
            <div style={{ marginBottom: '10%' }}>
              {React.Children.toArray(
                productCarts.map((item) => <CartItem data={item} />)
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
                // style={{
                //   opacity: !isAbleToCheckout ? '0.5' : '1',
                //   borderRadius: '5px',
                //   background: '#30E700',
                //   width: '100%',
                //   fontSize: '16px',
                //   fontWeight: '500',
                //   height: '45px',
                //   marginBottom: '50px',
                // }}
                onClick={handleConfirm}
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        ) : (
          <div style={{ paddingTop: '120px' }}>
            {/* <ShopOutlined
              style={{
                display: 'flex',
                justifyContent: 'center',
                fontSize: '80px',
                color: 'darkgray',
              }}
            /> */}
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