import { Form, Input, Button } from 'antd';
import loginImg from '../assets/Group 1.png';
import { useEffect, useState } from 'react';
import { checkInputFormat } from '../utils/misc/validation';
import axiosClient from '../utils/axiosClient';
import { useNavigate, useLocation } from 'react-router-dom';
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { saveReferrer } from '../redux/slices/userSlice';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation()
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  // const [rerender, setRerender] = useState(false)
  const [error, setError] = useState('')
  const { t } = useTranslation()
  const queryString = location.search;
  const urlParams = new URLSearchParams(queryString);
  const searchParams = new URLSearchParams(location.search);
  const retailerId = searchParams.get("retailerId");
  const {referrer} = useSelector((state) => state.user);
  const dispatch = useDispatch()

  useEffect(() => {
    if(!referrer && retailerId) {
      (async() => {
        try {
        const res = await axiosClient.get("public/retailers?id=" + retailerId);
        if(res) {
          console.log("getRefferer")
          const val = res?.data[0]?.name
          dispatch(saveReferrer(val))
        }
      }catch(error) {
        alert("Failed to Identify Event Referrer")
        console.error("Failed to Identify Event Referrer")
      }
      })()
    }
  }, [])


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
        const registeredByRetailerId = urlParams.get("retailerId") || null

        const data = {
          phone: 60 + values.phone,
          identity: res.data?.identity,
          referralCode: urlParams.get('referralCode') ? urlParams.get('referralCode') : null,
          utmTerm: searchParams.get('utm_term'),
          utmMedium: searchParams.get('utm_medium'),
          utmSource: searchParams.get('utm_source'),
          utmContent: searchParams.get('utm_content'),
          utmCampaign: searchParams.get('utm_campaign'),
          registeredByRetailerId
        };

        localStorage.setItem('user-token', res.data.token);
        navigate("/verify" + queryString, { state: data });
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
      <h3 className='bauhaus mt-5' style={{fontSize: "27px"}}>{t("Log In")}</h3>
      <img src={loginImg} className='mt-5 fit-contain' style={{height: "234px", width: "234px"}} alt="" />
      <p className='montserrat small-t align-left mt-3' style={{fontSize: "14px"}}>{t('LoginText')}</p>
      <WhatsAppHotline />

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
              className='phone-input py-1'
              style={{ marginRight: '17px', width: '16%', backgroundColor: 'white', border: '2px solid grey' }}
              disabled
              placeholder='+60' />
            <Input
              className='py-1'
              placeholder={t('Enter Number')}
              style={{ width: '78%', border: '2px solid grey' }}
            />
          </div>
        </Form.Item>
        {referrer && (<p className='montserrat-14'>Referrer: {referrer}</p>)}
        <Form.Item>
          <Button loading={loading} htmlType='submit' disabled={disabled} style={{ width: '100%', fontSize: "18px" }} className='montserrat mt-5 landing-btn'>
            {t('Login')}
          </Button>
        </Form.Item>
      </Form>
    </div >
  )
}

export default Login;