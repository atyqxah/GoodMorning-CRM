import { Form, Input, Button } from 'antd';
import loginImg from '../assets/Group 1.png'
import { useState } from 'react';
import checkInputFormat from '../utils/misc/validation';
import axiosClient from '../utils/axiosClient';
import { useNavigate } from 'react-router-dom';
import helpline from '../assets/icons/Group 38240.png';

const Login = () => {
  const navigate = useNavigate();
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('')

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      setDisabled(false);
    }
  };

  const handleSubmit = async (values) => {
    // console.log(values);
    // console.log(process.env.REACT_APP_COMPANY_ID)
    setLoading(true);
    try {
      const sendData = {
        phone: 60 + values.phone,
        type: 'PHONE'
        // companyId: process.env.REACT_APP_COMPANY_ID,
        // language: "en",
      };
      const res = await axiosClient.post('/auth/check-user', sendData);

      setLoading(false);

      if (res) {
        const data = {
          phone: 60 + values.phone,
          identity: res.data?.identity,
          // storeId,
        };
        console.log(res.data)
        localStorage.setItem('user-token', res.data.token);
        navigate('/verify', { state: data })
      }

    } catch (error) {
      // setErrorModal(true);
      setLoading(false);
      // setExist(true);
      setError(error.response.data.error);
    }
  };

  return (
    <div id='login-page' className='px-2'>
      <h3 className='bauhaus mt-5'>Log In</h3>
      <img src={loginImg} className='mt-5 half-width fit-contain' alt="" />
      <p className='small-t align-left mt-3'>To log in, please provide your phone number:</p>
      <div className="fixed-whatsapp" style={{ top: '35%' }}>
        <a href="https://wa.me/+60132687861" target="_blank">
          <img
            src={helpline}
            alt="whatsapp"
            style={{ objectFit: "contain", height: "4rem" }}
          />
        </a>
      </div>
      <Form onFinish={handleSubmit}>
        <Form.Item
          name='phone'
          rules={[
            { validator },
            {
              required: true,
              message: 'Phone number is required'
            }
          ]}
          className='mt-2'>
          <div>
            <Input
              className='py-1'
              style={{ marginRight: '17px', width: '16%', backgroundColor: 'white', border: '2px solid grey' }}
              disabled
              placeholder='+60' />
            <Input
              className='py-1'
              placeholder='Enter your phone number'
              style={{ width: '78%', border: '2px solid grey' }}
            />
          </div>
        </Form.Item>
        <Form.Item>
          <Button loading={loading} htmlType='submit' disabled={disabled} style={{ width: '100%' }} className='mt-5 landing-btn'>
            Login
          </Button>
        </Form.Item>
      </Form>
    </div >
  )
}

export default Login;