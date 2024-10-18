import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { Checkbox, message } from "antd";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import pdpa from '../assets/GoodMorning CRM_ Privacy Policy Template_V1_ 11012024 (Approved).pdf';
import { saveUser } from "../redux/slices/userSlice";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const Preferences = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user)
  const [configs, setConfigs] = useState(user?.configNoti)
  const [directMail, setDirectMail] = useState();
  const [email, setEmail] = useState();
  const [generalEmail, setGeneralEmail] = useState();
  const [sms, setSms] = useState();
  const [phoneCall, setPhoneCall] = useState();
  const [call, setCall] = useState();
  const [userCart, setUserCart] = useState([])
  const localtoken = localStorage.getItem('user-token');
  const { t } = useTranslation();

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  useEffect(() => {
    if (user) {
      setConfigs(user?.configNoti)
      setDirectMail(user?.configNoti?.membership?.directMail)
      setEmail(user?.configNoti?.membership?.email)
      setSms(user?.configNoti?.membership?.sms)
      setPhoneCall(user?.configNoti?.membership?.phoneCall)
      setCall(user?.configNoti?.membership?.call)
      setGeneralEmail(user?.configNoti?.general?.email)
    }
  }, [user])

  useEffect(() => {
    const onChange = async () => {
      try {
        //       general:{
        //     email: true
        //     },
        //     membership: {
        //         email: true,
        //             directMail:true
        //      }
        // }
        // console.log(email)
        const res = await axiosClient.post('/profile/update', {
          configNoti: {
            general: {
              email: generalEmail
            },
            membership: {
              email,
              directMail,
              sms,
              phoneCall,
              call
            }
          }
        });

        if (res) {
          dispatch(saveUser(res.data.updatedUser))
          // setLoading(true)
          // setSuccess(true);
        }

      } catch (err) {
        message.error(err.message)
      }
    };
    onChange();
  }, [directMail, email, generalEmail, sms, phoneCall, call]);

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
    <div id="preferences-page" className="px-3">
      {user ?
        <>
          <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
            <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
            <h2 className="bauhaus-27">{t('Preferences')}</h2>
            <div className="pos-rel">
              <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
              {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
            </div>
          </div>
          <WhatsAppHotline />

          <p className="mt-2 align-justify montserrat-14">{t('I would like to receive communication from GoodMorning Global about nutritional information, member benefits, latest products updates, member offers and other information. Contact GoodMorning Global for any questions. For further reading, please read')} “<span className="t-orange"><a href={pdpa} className="no-underline t-orange" target="_blank" rel="noreferrer">{t('Privacy Policy')}</a></span>”.</p>
          <div className="d-flex justify-content-between my-3 align-items-center">
            <Checkbox
              onChange={() => { setDirectMail(prevMail => !prevMail) }}
              checked={directMail}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t('Direct Mail')}
            </p>
            <Checkbox
              onChange={() => { setEmail(prevMail => !prevMail) }}
              checked={email}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t('Email')}
            </p>
            <Checkbox
              onChange={() => { setSms(prevMail => !prevMail) }}
              checked={sms}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t('SMS')}
            </p>
          </div>
          <div style={{ width: '65%' }} className="d-flex my-3 justify-content-between align-items-center">
            <Checkbox
              onChange={() => { setPhoneCall(prevMail => !prevMail) }}
              checked={phoneCall}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t("Phone Call")}
            </p>
            <Checkbox
              onChange={() => { setCall(prevMail => !prevMail) }}
              checked={call}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t("Call")}
            </p>
          </div>
          <p className="align-justify montserrat-14">
            {t("I would like to receive communication on product updates, promotions & loyalty program from GoodMorning Global. You can unsubscribe at any time by updating this page.")}
          </p>
          <div className="d-flex my-3 align-items-center">
            <Checkbox
              onChange={() => { setGeneralEmail(prevMail => !prevMail); }}
              checked={generalEmail}
              className="pref-check"
            />
            <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left montserrat-14">
              {t("Email")}
            </p>
          </div>
        </>
        : null}
      <BottomBar page={'profile'} />
    </div>
  )
}

export default Preferences;