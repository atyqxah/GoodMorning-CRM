import closeBtn from '../assets/icons/Frame 2608321.png'
import { message, Checkbox } from 'antd';
import React, { useState } from 'react';
import axiosClient from '../utils/axiosClient';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CartItem = ({ data: _cartItem, setIsLoading, setUserCart, setForceRenderKey, forceRenderKey }) => {
  const location = useLocation()
  const { t } = useTranslation()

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


  const handleIncrement = (item) => {
    updateCart({
      cartId: item.id,
      qty: item.qty + 1,
    });
  };

  console.log(forceRenderKey)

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
                console.log(_cartItem.isSelected)
                // setForceRenderKey(forceRenderKey + 1);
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
                {t('pts')}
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
            {/* <button
              onClick={() => handleDecrement(_cartItem)}
              className="adjust-quantity-btn"
            >
              -
            </button> */}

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
            {/* <button
              onClick={() => handleIncrement(_cartItem)}
              className="adjust-quantity-btn"
            >
              +
            </button> */}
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
export default CartItem;