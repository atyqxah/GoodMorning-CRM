import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Modal, message } from 'antd';
import { FormOutlined, DeleteOutlined } from '@ant-design/icons';
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import axiosClient from '../utils/axiosClient';
import BottomBar from '../components/BottomBar';
import helpline from '../assets/icons/Group 38240.png';

const AddressPage = () => {
  const navigate = useNavigate();
  // const [params] = useSearchParams();
  // const [submit, setSubmit] = useState(false);
  // const [allAddress, setAllAddress] = useState([]);
  const [deletedAddresses, setDeletedAddresses] = useState([]);
  const [addr, setAddr] = useState([]);
  const [error, setError] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  useEffect(() => {
    const checkUserAddr = async () => {
      try {
        const res = await axiosClient.get('/users/details');
        const activeAddr = res.data.data.addressInfo.filter(
          (address) => !address.deletedAt
        );
        setAddr(activeAddr);
      } catch (error) {
        setError(error.res.data.error);
        console.log('error', error);
      }
    };
    checkUserAddr();
  }, []);

  const deleteAddress = async (item) => {
    setIsDelete(false);
    try {
      await axiosClient.post('/address/update', {
        addrUpdate: item,
        addrDelete: true,
      });

      item.markedForDeletion = true;
      setAddr((prevAddresses) =>
        prevAddresses.filter((address) => address.id !== item.id)
      );

    } catch (error) {
      console.error('Error deleting address:', error);
    }
  };

  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get('/carts/summary')
        .then((result) => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) &&
              setUserCart(result.data.data.cartItems)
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

  return (
    <div id='address-page' className='px-2'>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus">Delivery Details</h2>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <div className="fixed-whatsapp" style={{ top: '35%' }}>
        <a href="https://wa.me/+60132687861" target="_blank">
          <img
            src={helpline}
            alt="whatsapp"
            style={{ objectFit: "contain", height: "4rem" }}
          />
        </a>
      </div>
      <div className="mx-1 mt-2">
        {addr.map((ele, index) => {
          if (deletedAddresses.includes(ele.id)) {
            return null;
          }

          return (
            <div className="mt-2" key={index}>
              {/* <div */}
              {/* style={{
                  borderRadius: '15px',
                  height: '130px',
                  position: 'relative',
                }} */}
              {/* > */}
              <div style={{ justifyContent: 'left' }}>
                <div className="address-card">
                  <div className='align-left'>
                    <div className="d-flex justify-content-between">
                      <p style={{ fontSize: '18px' }} className="font-weight-bold">{ele?.name || 'N/A'}</p>
                      <div
                        style={{ textAlign: 'right' }}
                        onClick={() => setIsDelete(true)}
                      >
                        <div
                          className="delete-address-btn"
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <DeleteOutlined />
                        </div>
                      </div>
                    </div>
                    <p
                      className="full-width"
                      style={{ color: '#64656A' }}
                    >
                      {ele.line1} {ele.line2},<br />
                      {ele.postcode}, {ele.city}
                    </p>
                    <p className="fontSize-16" style={{ color: '#64656A' }}>
                      {ele.phone}
                    </p>
                    <div
                      style={{ textAlign: 'right' }}
                      onClick={() => navigate('/update/address', { state: ele })}
                    >
                      <div
                        className="edit-address-btn center-content"
                      >
                        <FormOutlined />
                        <span
                          style={{ marginLeft: '5px', fontWeight: '500' }}
                        >
                          Edit Delivery Address
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* </div> */}
              <Modal
                open={isDelete}
                centered
                footer={null}
                width={300}
                closable={false}
              >
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <img
                    src=''
                    alt=""
                    style={{ width: '20%' }}
                  ></img>
                </div>
                <br />
                <div
                  className='t-orange'
                  style={{
                    fontWeight: 'bold',
                    fontSize: '20px',
                    textAlign: 'center',
                  }}
                >
                  Are you sure you want to delete this address info?
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>

                  <Button
                    onClick={() => deleteAddress(ele)}
                    className='landing-btn'
                  >
                    Yes
                  </Button>
                  <Button
                    onClick={() => setIsDelete(false)}
                    className='border-btn'
                  >
                    No
                  </Button>
                </div>
              </Modal>
            </div>
          );
        })}
        <div className="mt-2" style={{ marginBottom: '80px' }}>
          {addr.length < 5 ? (
            <p
              className="align-center t-orange font-weight-bold"
              onClick={() => navigate('/add/address')}
            >
              Add New Address
            </p>
          ) : null}
        </div>
      </div>
      <BottomBar page={'profile'} />
    </div >
  );
};

export default AddressPage;