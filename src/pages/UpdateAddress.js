import { Button, Form, Input, message } from "antd"
import { useState, useEffect } from "react";
import { checkInputFormat } from "../utils/misc/validation";
import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import axiosClient from "../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";
import SuccessModal from '../components/SuccessModal'
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const UpdateAddress = () => {
  const location = useLocation();
  const navigate = useNavigate()
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false)
  const [success, setSuccess] = useState(false);
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])
  const { t } = useTranslation()

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  useEffect(() => {
    if (location.state) {
      form.setFieldsValue({
        name: location.state?.name,
        number: location.state?.phone,
        line1: location.state?.line1,
        line2: location.state?.line2,
        city: location.state?.city,
        postcode: location.state?.postcode,
      })
    }

  }, [location.state]);

  const onFinish = async (addressUpdate) => {
    addressUpdate.id = location.state.id;
    // let updateInfo = { ...values, addrId, userId };
    try {
      const res = await axiosClient.post('/address/update', {
        addrUpdate: { ...addressUpdate },
      });
      if (res) {
        setSuccess(true);
      }
    } catch (error) {
      console.error('Error:', error);
      throw error;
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
    <div className="px-3" style={{marginBottom: "74px"}}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus" style={{fontSize: "27px"}}>{t('Delivery Details')}</h2>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <p className="align-left mt-2 montserrat" style={{fontSize: "16px"}}>{t("DeliveryAddress")}</p>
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
                <label className="form-item-label montserrat-14">{t('Name')}</label>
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
                className="receipt-input montserrat"
                type="text"
                placeholder={t('Enter your name')}
                style={{fontSize: "12px"}}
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
                <label className="form-item-label montserrat-14">
                  {t('MobileNumber')}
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
                className="receipt-input montserrat"
                // type="number"
                placeholder={t("Enter your mobile number")}
                required
                style={{fontSize: "12px"}}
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
                <label className="form-item-label montserrat-14">{t('Line1')}</label>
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
                className="receipt-input montserrat"
                type="text"
                placeholder={t('EnterLine1')}
                style={{fontSize: "12px"}}
                required
              />
            </Form.Item>
            <Form.Item name="line2"
              label={
                <label className="form-item-label montserrat-14">{t('Line2')}</label>
              }
              rules={[
                {
                  required: true,
                  message: 'Please input your address!',
                },
              ]}
            >
              <Input
                className="receipt-input montserrat"
                type="text"
                placeholder={t('EnterLine2')}
                style={{fontSize: "12px"}}
              />
            </Form.Item>

            <div
              className="d-flex"
              style={{ justifyContent: 'space-evenly', gap: '20px' }}
            >
              <Form.Item
                name="city"
                label={
                  <label className="form-item-label montserrat-14">{t('City')}</label>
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
                  className="receipt-input montserrat"
                  style={{fontSize: "12px"}}
                  type="text"
                  placeholder="City"
                  required
                // onChange={isCity}
                />
              </Form.Item>

              <Form.Item
                name="postcode"
                label={
                  <label className="form-item-label montserrat-14">
                    {t("ZIP / Postcode")}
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
                  className="receipt-input montserrat"
                  type="number"
                  placeholder='Postcode'
                  required
                  style={{fontSize: "12px"}}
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
            className="landing-btn montserrat"
            style={{fontSize: "18px"}}
          >
            {t('Save')}
          </Button>
        </div>
      </Form >
      <BottomBar page={'profile'} />
      <SuccessModal setSuccess={setSuccess} success={success} message={'Address have been successfully updated.'} />
    </div >
  )
}

export default UpdateAddress;