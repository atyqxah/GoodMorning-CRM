import { useEffect, useState } from 'react';
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png';
import WhatsAppHotline from '../components/HotlineButton';
import axiosClient from '../utils/axiosClient';
import { message } from 'antd';
import coin from '../assets/icons/Group 21(1).png';
import giftIcon from '../assets/icons/Group.png';
import { useNavigate } from 'react-router-dom';
import { saveUser } from '../redux/slices/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import howToEarn from '../assets/Frame 2608459.png'
import BottomBar from '../components/BottomBar';
import { useTranslation } from 'react-i18next';

const Referral = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [userCart, setUserCart] = useState([]);
  const localtoken = localStorage.getItem('user-token')

  useEffect(() => {
    if(!localtoken){
      navigate('/landing')
    }
  }, [])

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

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get('/users/details');

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo))
          // console.log(res.data)
        }

      } catch (error) {
        message.error(error.message);
      }
    };
    check()
  }, [])

  return (
    <div id="referral-page" className='pb-5'>
      <div className='orange-overlay px-3'>
        <div className="d-flex justify-content-between pt-5" style={{ alignItems: 'center' }}>
          <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
          <h2 className="bauhaus" style={{fontSize: "27px"}}>{t('Refer & Earn')}</h2>
          <div className="pos-rel">
            <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
            {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
          </div>
        </div>
        <img src={giftIcon} className='fit-contain my-2' alt="" />
        <div className="center-content">
          <img src={coin} style={{ width: '15%', height: '5%' }} alt="" />
          <h1 className='ml-1 bauhaus t-orange' style={{ display: 'inline' }}>10</h1>
        </div>
        <p className='small-t my-1 t-grey montserrat' style={{fontSize: "13px"}}>{t('Refer friends, get EXTRA points!')}</p>
        <div className="refer-link-container">
          <p className='xs-t t-orange montserrat' style={{fontSize: "12px"}}>https://goodmorning.com.my/loyalty/login?referralCode={user?.referralCode}</p>
          <div
            className="px-1 center-content cursor-pointer t-white"
            style={{
              padding: '5px',
              width: '25%',
              backgroundColor: "#fe5000",
              borderRadius: "8px",
            }}
            onClick={() => {
              navigator.clipboard.writeText(`https://goodmorning.com.my/loyalty/login?referralCode=${user?.referralCode}`);
              message.success("Copied!")
            }}
          >
            <p style={{ color: '#feeae0', fontSize: "14px"}} className="montserrat">
              {t('Copy')}</p>
          </div>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start", width: "70%", height: "290px", margin: "30px auto", position: "relative", wordBreak: "break-word"}}>
        <div style={{display: "flex", justifyContent: "center", alignItems: "center", gap: "10px"}}>
          <div className="montserrat-12" style={{background: "#FB854E", width: "18px", height: "18px", textAlign:"center", borderRadius: "50%", fontWeight: "600", display: "flex",justifyContent: "center", alignItems: "center", position: "absolute", left: "-3.5%"}}>i</div>
        <h4 className="montserrat" style={{fontSize: "18px", color: "#300F00", fontWeight: "500", paddingLeft: "20px"}}>{t('How does it work?')}</h4>
        </div>
        
        <div style={{display: "flex", flexDirection: "column", borderLeft: "2px dashed #FB854E", position: "relative", width: "99%", height: "80%", marginLeft: "auto", justifyContent: "space-between"}}>
        <div style={{display: "flex", gap: "10px"}}>
        <div className="montserrat-12" style={{background: "#FB854E", width: "24px", height: "24px", textAlign:"center", borderRadius: "50%", fontWeight: "600", display: "flex",justifyContent: "center", alignItems: "center", position:"absolute", left:"-4.5%", padding: "10px"}}>1</div>
        <div style={{display: "flex", flexDirection: "column",alignItems: "flex-start", paddingLeft: "20px"}}>
        <p className="montserrat-16 pl-2" style={{color: "#300F00", fontWeight: "500"}}>{t('Invite Your Friends')}</p>
        <p className="montserrat-14 pl-2" style={{color: "#7D2700"}}>{t('Share your referral link.')}</p>
        </div>
        </div>

        <div style={{display: "flex", gap: "10px"}}>
        <div className="montserrat-12" style={{background: "#FB854E", width: "24px", height: "24px", textAlign:"center", borderRadius: "50%", fontWeight: "600", display: "flex",justifyContent: "center", alignItems: "center", position:"absolute", left:"-4.5%"}}>2</div>
        <div style={{display: "flex", flexDirection: "column",alignItems: "flex-start", paddingLeft: "20px"}}>
        <p className="montserrat-16 pl-2" style={{color: "#300F00", fontWeight: "500", textAlign:"left",}}>{t('They earn 10 points.')}</p>
        <p className="montserrat-14 pl-2" style={{color: "#7D2700", textAlign:"left",}}>{t('Your friend will earn 10 points for using your link.')}</p>
        </div>
        </div>

        <div className="last-referral" style={{display: "flex", gap: "10px", position: "relative"}}>
        <div className="montserrat-12" style={{background: "#FB854E", width: "24px", height: "24px", textAlign:"center", borderRadius: "50%", fontWeight: "600", display: "flex",justifyContent: "center", alignItems: "center", position:"absolute", left:"-4.5%"}}>3</div>
        <div style={{display: "flex", flexDirection: "column",alignItems: "flex-start", paddingLeft: "20px"}}>
          <p className="montserrat-16 pl-2" style={{color: "#300F00", fontWeight: "500", textAlign:"left",}}>{t('You earn too!')}</p>
          <p className="montserrat-14 pl-2" style={{color: "#7D2700", textAlign:"left",}}>{t('For each referral you get 10 points!')}</p>
        </div>
        </div>
        </div>
        </div>
      {/* <img src={howToEarn} className='py-3 px-3 full-width fit-contain' alt="" /> */}
      <WhatsAppHotline />
      <BottomBar />
    </div>
  )
}

export default Referral;