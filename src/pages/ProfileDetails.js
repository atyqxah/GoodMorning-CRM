import { Button, Form, Input } from "antd";
import axiosClient from "../utils/axiosClient";
import { useEffect, useState } from "react";
import checkInputFormat from "../utils/misc/validation";
import BottomBar from "../components/BottomBar";
import SuccessModal from "../components/SuccessModal";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import { useNavigate } from "react-router-dom";

const ProfileDetails = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('')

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
      form.setFieldsValue({
        name: userData?.name,
        email: userData?.email,
        phone: userData?.phone,
        dob: userData.dob ? userData.dob.split("-").reverse().join("-") : 'DD/MM/YYYY',
        // console.log(dob)
      })
      console.log(userData.dob)
    }

  }, [userData]);

  const onFinish = async (values) => {
    setLoading(true)
    try {
      const res = await axiosClient.post('/profile/update', { values: { ...values } });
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

  return (
    <div className="mx-5">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img onClick={() => navigate(-1)} src={backArrow} className="fit-contain" alt="" />
        <h2 className="bauhaus">Profile</h2>
        <img src={cart} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
      </div>
      <Form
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
            name="phone"
            label={
              <label className="form-item-label">Mobile Number</label>
            }
          >
            <Input
              className='receipt-input'
              placeholder="Enter your phone number"
            // onChange={isNumber}
            />
          </Form.Item>
          <Form.Item
            name="dob"
            label={<label className="form-item-label">Date of Birth</label>}
          // validateStatus={errorDob ? 'error' : null}
          // help={errorDob}
          >
            <Input
              className='receipt-input'
              type="date"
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
    </div>
  )
}

export default ProfileDetails