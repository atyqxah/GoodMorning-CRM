import { Form, Input, Button, Checkbox, DatePicker } from 'antd';
import registerImg from '../assets/Group 1(1).png'
import { useState } from 'react';
import SuccessModal from '../components/SuccessModal';
import UnsuccessModal from '../components/UnsuccessfulModal';
import checkInputFormat from '../utils/misc/validation';
import axiosClient from '../utils/axiosClient';
import { useLocation, useNavigate } from 'react-router-dom';

const Register = () => {
  const location = useLocation()
  const navigate = useNavigate();
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [unsuccess, setUnsuccess] = useState(false);
  const [error, setError] = useState('');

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
    setLoading(true);

    try {
      const register = {
        name: values.name,
        phone: location.state?.phone,
        email: values.email,
        companyId: process.env.REACT_APP_COMPANY_ID,
        // storeId: storeId ? storeId : null,
      };

      const res = await axiosClient.post('/auth/register', register);
      if (res) {
        localStorage.setItem('user-token', res.data.token);
        navigate('/home');
      }
    } catch (err) {
      setLoading(false);
      console.log(err);
      setError(err.response.data.message);
    }
  };

  return (
    <div id='register-page' className='px-2'>
      <h3 className='bauhaus mt-5'>Registration</h3>
      <img src={registerImg} className='mt-5 half-width fit-contain' alt="" />
      <p className='mt-3 '>Please complete the form to proceed</p>
      <Form onFinish={handleSubmit}>
        <Form.Item
          name='name'
          rules={[
            { validator },
            {
              required: true,
              message: 'Full name is required'
            }
          ]}
          className='mt-2 mb-2'>
          <Input
            className='py-1'
            placeholder='Full Name'
            style={{ width: '100%', border: '2px solid grey' }}
          />
        </Form.Item>
        <Form.Item
          name='dob'
          rules={[
            { validator },
            {
              required: true,
              message: 'Date of birth is required'
            }
          ]}
          className='mt-1 mb-2'>
          <DatePicker placeholder='Date of Birth' suffixIcon={null} />
        </Form.Item>
        <Form.Item
          name='email'
          rules={[
            { validator },
          ]}
          className='mt-1'>
          <Input
            className='py-1'
            placeholder='Email'
            style={{ width: '100%', border: '2px solid grey' }}
          />
        </Form.Item>
        <div className="d-flex justify-content-between">
          <Checkbox
            required
          />
          <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">I agree to the Good Morning Global’s <a href='' className="t-orange t-underline" target="_blank" rel="noreferrer">Terms and Conditions</a>
            {" "}and the <a href='' className="t-orange t-underline" target="_blank" rel="noreferrer">Privacy Policy</a>.

          </p>
        </div>
        <div className="d-flex justify-content-between mt-1">
          <Checkbox
            required
          />
          <span style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">I authorize Good Morning Global to share my personal data* with selected third parties to provide value-added services as a G-Connect member.
          </span>
        </div>
        <Form.Item>
          <Button htmlType='submit' loading={loading} disabled={disabled} style={{ width: '100%' }} className='mt-5 landing-btn'>
            Submit
          </Button>
        </Form.Item>
      </Form>
      <p>Already have an account? <span className='t-orange' onClick={() => navigate('/login')}>Login Here</span></p>
      <SuccessModal success={success} setSuccess={setSuccess} message={'Your account has been successfully registered.'} />
      <UnsuccessModal unsuccess={unsuccess} setUnsuccess={setUnsuccess} />
    </div>
  )
}

export default Register;