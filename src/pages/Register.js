import { Form, Input, Button, Checkbox } from 'antd';
import registerImg from '../assets/Group 1(1).png'
import { useState } from 'react';
import SuccessModal from '../components/SuccessModal';
import UnsuccessModal from '../components/UnsuccessfulModal';
import checkInputFormat from '../utils/misc/validation';

const Register = () => {
  const [disabled, setDisabled] = useState(true)
  const [success, setSuccess] = useState(false);
  const [unsuccess, setUnsuccess] = useState(false);

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      setDisabled(false);
    }
  };

  return (
    <div id='register-page' className='px-2'>
      <h3 className='bauhaus mt-5'>Registration</h3>
      <img src={registerImg} className='mt-5 half-width fit-contain' alt="" />
      <p className='mt-3 '>Please complete the form to proceed</p>
      <Form>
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
          name='number'
          rules={[
            { validator },
            {
              required: true,
              message: 'Phone number is required'
            }
          ]}
          className='mt-1 mb-2'>
          <div>
            <Input
              className='py-1'
              style={{ color: 'black', marginRight: '17px', width: '16%', backgroundColor: 'white', border: '2px solid grey' }}
              disabled
              placeholder='+60' />
            <Input
              className='py-1'
              placeholder='Enter your phone number'
              style={{ width: '78%', border: '2px solid grey' }}
            />
          </div>
        </Form.Item>
        <Form.Item
          name='email'
          rules={[
            { validator },
            {
              required: true,
              message: 'Email is required'
            }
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
          <Button disabled={disabled} style={{ width: '100%' }} className='mt-5 landing-btn'>
            Submit
          </Button>
        </Form.Item>
      </Form>
      <p>Already have an account? <span className='t-orange'>Login Here</span></p>
      <SuccessModal success={success} setSuccess={setSuccess} />
      <UnsuccessModal unsuccess={unsuccess} setUnsuccess={setUnsuccess} />
    </div>
  )
}

export default Register;