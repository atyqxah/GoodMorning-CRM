import { Button, Form, Input, message } from "antd"
import { useEffect, useState } from "react";
import checkInputFormat from "../utils/misc/validation";
import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import SuccessModal from '../components/SuccessModal'
import helpline from '../assets/icons/Group 38240.png';

const AddAddress = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false)
  const [success, setSuccess] = useState(false);
  const [userCart, setUserCart] = useState([])

  const onFinish = async (values) => {
    if (!values) {
      setSuccess(false);
      // setErrorMsg('Please fill in all the information above');
    }
    try {
      const res = await axiosClient.post('/address/create', {
        newAddr: values,
      });
      if (res) {
        setSuccess(true);
      }
    } catch (e) {
      console.log('error', e);
    }
  };

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      setDisabled(false);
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
    <div className="px-3" style={{ paddingBottom: '80px' }}>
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
      <p className="align-left mt-2">Enter your address for delivery.</p>
      <Form
        layout="vertical"
        name="add_update_address"
        form={form}
        onFinish={onFinish}
        autoComplete="off"
      >
        <div>
          <div className="mt-2">
            <Form.Item
              name="name"
              label={
                <label className="form-item-label">Name</label>
              }
              rules={[
                { validator },
                {
                  required: true,

                  message: 'Please input your name!'
                },
              ]}
            >
              <Input
                className="receipt-input"
                type="text"
                placeholder='Enter your name'
                required
              // onChange={isName}
              />
            </Form.Item>
            {/* {errorName ? (
              <>
                {' '}
                <div
                  style={{
                    color: 'red',
                    marginTop: '-5%',
                    textAlign: 'left',
                  }}
                >
                  {errorName}
                </div>
                <br />
              </>
            ) : null} */}

            <Form.Item
              name="number"
              label={
                <label className="form-item-label">
                  Mobile Number
                </label>
              }
              rules={[
                { validator },
                {
                  required: true,
                  message: 'Please input your number!'
                }
              ]}
            >
              <Input
                className="receipt-input"
                // type="number"
                placeholder="Enter your mobile number"
                required
              // onChange={isNumber}
              />
            </Form.Item>
            {/* {errorNumber ? (
              <>
                {' '}
                <div
                  style={{
                    color: 'red',
                    marginTop: '-5%',
                    textAlign: 'left',
                  }}
                >
                  {errorNumber}
                </div>
                <br />
              </>
            ) : null} */}

            <Form.Item
              name="line1"
              label={
                <label className="form-item-label">Address line 1</label>
              }
              rules={[
                {
                  required: true,
                  message: 'Please input your address!',
                },
              ]}
              style={{ color: 'red' }}
            >
              <Input
                className="receipt-input"
                type="text"
                placeholder='Enter your address (line 1)'
                required
              />
            </Form.Item>
            <Form.Item name="line2"
              label={
                <label className="form-item-label">Address line 2</label>
              }
              rules={[
                {
                  required: true,
                  message: 'Please input your address!',
                },
              ]}
            >
              <Input
                className="receipt-input"
                type="text"
                placeholder='Enter your address (line 2)'
              />
            </Form.Item>

            <div
              className="d-flex"
              style={{ justifyContent: 'space-evenly', gap: '20px' }}
            >
              <Form.Item
                name="city"
                label={
                  <label className="form-item-label">City</label>
                }
                rules={[
                  {
                    required: true,
                    message: 'Please input your city!',
                  },
                ]}
                style={{ minWidth: '150px' }}
                className="w-100 ms-2"
              >
                <Input
                  className="receipt-input"
                  type="text"
                  placeholder="City"
                  required
                // onChange={isCity}
                />
              </Form.Item>

              <Form.Item
                name="postcode"
                label={
                  <label className="form-item-label">
                    ZIP / Postcode
                  </label>
                }
                className="w-100"
                rules={[
                  {
                    required: true,
                    message: 'Please input your postcode!',
                  },
                ]}
              >
                <Input
                  className="receipt-input"
                  type="number"
                  placeholder='Postcode'
                  required
                // onChange={isPostcode}
                />
              </Form.Item>
            </div>
            {/* {errorCity ? (
              <div style={{ color: 'red', textAlign: 'left' }}>
                {errorCity}
              </div>
            ) : null}
            {errorPostcode ? (
              <div style={{ color: 'red', textAlign: 'left' }}>
                {errorPostcode}
              </div>
            ) : null} */}
          </div>
          <Button
            disabled={disabled}
            loading={loading}
            htmlType="submit"
            className="landing-btn"
          >
            Save
          </Button>
        </div>
      </Form >
      <BottomBar page={'profile'} />
      {/* <Form
        layout="vertical"
        name="add_update_address"
        form={form}
        onFinish={onFinish}
        autoComplete="off"
      >
        <div>
          <div className="mx-5 mt-2">
            <Form.Item
              name="name"
              label={
                <label className="form-item-label">Name</label>
              }
              rules={[
                {
                  message: t('inputName'),
                },
              ]}
            >
              <Input
                type="text"
                placeholder=Enter your name
                required
                onChange={isName}
              />
            </Form.Item>
            {errorName ? (
              <>
                {' '}
                <div
                  style={{
                    color: 'red',
                    marginTop: '-5%',
                    textAlign: 'left',
                  }}
                >
                  {errorName}
                </div>
                <br />
              </>
            ) : null}

            <Form.Item
              name="phone"
              label={
                <label className="form-item-label">
                  Mobile Number
                </label>
              }
            >
              <Input
                type="number"
                placeholder="Enter your mobile number"
                required
                onChange={isNumber}
              />
            </Form.Item>
            {errorNumber ? (
              <>
                {' '}
                <div
                  style={{
                    color: 'red',
                    marginTop: '-5%',
                    textAlign: 'left',
                  }}
                >
                  {errorNumber}
                </div>
                <br />
              </>
            ) : null}

            <Form.Item
              name="line1"
              label={
                <label className="form-item-label">Address</label>
              }
              rules={[
                {
                  message: t('inputAddress'),
                },
              ]}
              style={{ color: 'red' }}
            >
              <Input
                type="text"
                placeholder=Enter your address (line 1)
                required
              />
            </Form.Item>
            <Form.Item name="line2" label="">
              <Input
                type="text"
                placeholder=Enter your address (line 2)
              />
            </Form.Item>

            <div
              className="d-flex"
              style={{ justifyContent: 'space-evenly', gap: '20px' }}
            >
              <Form.Item
                name="city"
                label={
                  <label className="form-item-label">City</label>
                }
                rules={[
                  {
                    // required: true,
                    message: t('inputCity'),
                  },
                ]}
                style={{ minWidth: '150px' }}
                className="w-100 ms-2"
              >
                <Input
                  type="text"
                  placeholder="City"
                  required
                  onChange={isCity}
                />
              </Form.Item>

              <Form.Item
                name="postcode"
                label={
                  <label className="form-item-label">
                    ZIP/Postcode
                  </label>
                }
                className="w-100"
                rules={[
                  {
                    message: t('inputPostcode'),
                  },
                ]}
              >
                <Input
                  type="number"
                  placeholder=58200
                  required
                  onChange={isPostcode}
                />
              </Form.Item>
            </div>
            {errorCity ? (
              <div style={{ color: 'red', textAlign: 'left' }}>
                {errorCity}
              </div>
            ) : null}
            {errorPostcode ? (
              <div style={{ color: 'red', textAlign: 'left' }}>
                {errorPostcode}
              </div>
            ) : null}
          </div>
          <div style={{ height: '15vh' }}></div>
          <Button
            loading={loading}
            htmlType="submit"
            className="submit-btn"
          >
            Submit
          </Button>
        </div>
      </Form> */}
      <SuccessModal setSuccess={setSuccess} success={success} message={'Address have been successfully saved.'} />
    </div >
  )
}

export default AddAddress