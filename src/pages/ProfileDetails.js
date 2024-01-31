import { Button, DatePicker, Form, Input, message } from "antd";
import axiosClient from "../utils/axiosClient";
import { useEffect, useState } from "react";
import checkInputFormat from "../utils/misc/validation";
import BottomBar from "../components/BottomBar";
import SuccessModal from "../components/SuccessModal";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import { useNavigate } from "react-router-dom";
import dayjs from 'dayjs';
import moment from "moment/moment";
import helpline from '../assets/icons/Group 38240.png';

const dateFormat = 'DD/MM/YYYY';

const ProfileDetails = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const initialDate = userData?.dob ? moment(userData.dob) : null;
  const [date, setDate] = useState(initialDate)
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      // setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      // setDisabled(false);
    }
  };

  useEffect(() => {
    // dispatch(checkUserSession({token: localtoken}));
    const checkUserInfo = async () => {
      try {
        const res = await axiosClient.get('/users/details');
        setUserData(res.data.data.personalInfo);
        // console.log(res);
      } catch (error) {
        setError(error.res.data.error);
        console.log('error', error);
      }
    }
    checkUserInfo();
  }, []);


  useEffect(() => {
    if (userData) {
      if (userData.dob) setDate(userData.dob.split("T")[0].split('-').reverse().join('/'))
      form.setFieldsValue({
        name: userData?.name,
        email: userData?.email,
        phone: userData?.phone,
        // dob: userData.dob ? moment(userData.dob) : 'DD/MM/YYYY',
        // console.log(dob)
      })
    }

  }, [userData]);

  const onChangeDate = (date, dateString) => {
    setDate(dateString);
  };

  const onFinish = async (values) => {
    setLoading(true)
    try {
      const res = await axiosClient.post('/profile/update', { values: { ...values, dob: date } });
      if (res) {
        setLoading(true)
        setSuccess(true);
      }

    } catch (err) {
      setLoading(true)
      console.log("error", err);
    }
    // dispatch(editUserDetails(values));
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
    <div className="mx-4">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img onClick={() => navigate(-1)} src={backArrow} className="fit-contain" alt="" />
        <h3 className="bauhaus">Personal Details</h3>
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
      <Form
        // initialValues={{dob: date}}
        form={form}
        layout="vertical"
        name="register"
        onFinish={onFinish}
        autoComplete="off"
      >
        <div className='mt-2'>
          <Form.Item
            name="name"
            label={<label className="form-item-label"> Full Name</label>}
            rules={[
              {
                validator
              },
            ]}

          >
            <Input
              className='receipt-input' type="text" placeholder='Full Name' />
          </Form.Item>
          <Form.Item
            name="email"
            label={<label className="form-item-label">Email Address</label>}
            rules={[
              {
                validator
              },
            ]}
            style={{ color: 'red' }}
          >
            <Input
              className='receipt-input' type="email" placeholder="Email" />
          </Form.Item>
          <Form.Item
            name="dob"
            label={<label className="form-item-label">Date of Birth</label>}
          // validateStatus={errorDob ? 'error' : null}
          // help={errorDob}
          >
            <DatePicker
              className='receipt-input'
              format={dateFormat}
              onChange={onChangeDate}
            // format="YYYY-MM-DD HH:mm:ss"
            // onBlur={(e) => {
            //   const dobValue = e.target.value;
            //   if (!isDateValid(dobValue)) {
            //     setErrorDob('Invalid date format');
            //   } else {
            //     setErrorDob('');
            //   }
            // }}
            />
          </Form.Item>
        </div>
        <Form.Item className="mt-2">
          <Button
            loading={loading}
            htmlType="submit"
            className="landing-btn"
          >
            Save
          </Button>
        </Form.Item>
      </Form >
      <SuccessModal success={success} setSuccess={setSuccess} message={'Your details have been successfully updated.'} />
      <BottomBar page={'profile'} />
    </div >
  )
}

export default ProfileDetails