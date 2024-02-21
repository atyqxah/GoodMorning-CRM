import { useDispatch, useSelector } from 'react-redux';
import gmLogoSilver from '../assets/icons/Layer_1(1).png';
import personIcon from '../assets/icons/kk.png';
import { Carousel, Slider, message } from "antd";
import axiosClient from '../utils/axiosClient';
import { saveUser } from '../redux/slices/userSlice';
import { useEffect, useState } from 'react';
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import { useNavigate } from 'react-router-dom';
import classicMedal from '../assets/icons/classic-medal 1(2).png';
import silverMedal from '../assets/icons/silver-medal 1(1).png';
import goldMedal from '../assets/icons/gold-medal 1.png';
import cardGold from '../assets/icons/Layer_1(7).png';
import cardClassic from '../assets/icons/Layer_1(5).png';
import BottomBar from '../components/BottomBar';
import welcomeIcon from '../assets/icons/welcome (1).png';
import expiryIcon from '../assets/icons/referral (1) 1.png';
import birthdayIcon from '../assets/icons/noto_birthday-cake.png';
import discountIcon from '../assets/icons/referral (1) 1(1).png';
import referralIcon from '../assets/icons/Group 38248(1).png';
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from 'react-i18next';

const Tiering = () => {
  const { t } = useTranslation()
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const [error, setError] = useState('');
  const [tier, setTier] = useState('classic');
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])



  useEffect(() => {
    const check = async () => {
      try {
        // const sendData = {
        //   phone: 0 + values.number,
        //   // companyId: process.env.REACT_APP_COMPANY_ID,
        //   // language: "en",
        // };
        const res = await axiosClient.get('/users/details');

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo))
          console.log(res.data)
        }

      } catch (error) {
        setError(error.response.data.error);
      }
    };
    check()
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

  return (
    <div id="tiering-page" className='px-3' style={{ paddingBottom: '100px' }}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus">{t('Tiering')}</h2>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <Carousel
        className='pb-4'
      // autoplay
      >
        <div>
          <div className="details-card px-1 py-2 mt-3 m-auto" style={{ transform: 'translateY(0%)', width: '99%' }}>
            <div className="d-flex">
              <div>
                <img src={cardClassic} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">VClassic</h3>
                <Slider tooltip={{ open: false }}
                  value={
                    user?.tier?.name === 'Classic'
                      ? (user?.totalUnitsEarnedLastCycle / 501) * 100
                      : user?.tier?.name === 'Silver'
                        ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                        : 100
                  } disabled={true} />
                <p style={{ marginTop: '-5px' }} className="font-weight-bold xs-t align-right">{user?.totalUnitsBalance}/{tier === 'classic' ? 500 : tier === 'silver' ? 1200 : 1201}</p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <div>
                <p className="small-t align-left">{user?.name}</p>
                <div className='d-flex'>
                  <img src={personIcon} className='mr-1 fit-contain' style={{ width: '12px' }} alt="" />
                  <span className='bauhaus' style={{ display: 'inline', fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</span>
                </div>
              </div>
              <div className="line"></div>
              <div>
                <p className="align-left t-grey">{t('Points')}</p>
                <h1 className='mr-1 bauhaus'>{user?.totalUnitsBalance}</h1>
              </div>
            </div>
          </div>
          <h2 className='align-left my-2'>{t('Tiering Benefits')}</h2>
          <div className="d-flex align-left" style={{ alignItems: 'center' }}>
            <img src={classicMedal} style={{ width: '25%' }} className='fit-contain' alt="" />
            <div className='ml-1'>
              <h3 className='montserrat'>VClassic</h3>
              <p style={{ margin: '5px 0' }} className='t-grey'>{t('Tiering Points Required')}:</p>
              <p className='montserrat font-weight-bold'>0 - 500 {t('Points')}</p>
            </div>
          </div>
          <h3 className='align-left my-2'>{t('Privileges')}</h3>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={welcomeIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>10 {t('Points')}</h3>
              <p>{t('Welcome Reward')}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={referralIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>10 {t('Points')}</h3>
              <p>{t('Referral Rewards')}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={expiryIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>{t('Yearly')}</h3>
              <p>{t('Tiering Expiring')}</p>
            </div>
          </div>
        </div>
        <div>
          <div className="details-card px-1 py-2 mt-3 m-auto" style={{ transform: 'translateY(0%)', width: '99%' }}>
            <div className="d-flex">
              <div>
                <img src={gmLogoSilver} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">VSilver</h3>
                <Slider tooltip={{ open: false }}
                  value={
                    user?.tier?.name === 'Classic'
                      ? (user?.totalUnitsEarnedLastCycle / 501) * 100
                      : user?.tier?.name === 'Silver'
                        ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                        : 100
                  } disabled={true} />
                <p style={{ marginTop: '-5px' }} className="font-weight-bold xs-t align-right">{user?.totalUnitsBalance}/1200</p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <div>
                <p className="small-t align-left">{user?.name}</p>
                <div className='d-flex'>
                  <img src={personIcon} className='mr-1 fit-contain' style={{ width: '12px' }} alt="" />
                  <span className='bauhaus' style={{ display: 'inline', fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</span>
                </div>
              </div>
              <div className="line"></div>
              <div>
                <p className="align-left t-grey">{t('Points')}</p>
                <h1 className='mr-1 bauhaus'>{user?.totalUnitsBalance}</h1>
              </div>
            </div>
          </div>
          <h2 className='align-left my-2'>{t('Tiering Benefits')}</h2>
          <div className="d-flex align-left" style={{ alignItems: 'center' }}>
            <img src={silverMedal} style={{ width: '25%' }} className='fit-contain' alt="" />
            <div className='ml-1'>
              <h3 className='montserrat'>VSilver</h3>
              <p style={{ margin: '5px 0' }} className='t-grey'>{t('Tiering Points Required')}:</p>
              <p className='montserrat font-weight-bold'>501 - 1200 {t('Points')}</p>
            </div>
          </div>
          <h3 className='align-left my-2'>{t('Privileges')}</h3>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={referralIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>10 {t('Points')}</h3>
              <p>{t('Referral Rewards')}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={birthdayIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>50 {t('Points')}</h3>
              <p>{t("Birthday Rewards")}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={discountIcon} style={{ width: '20%' }} className='fit-contain' alt="" />
            <div className='ml-1'>
              <h3 style={{ fontSize: '20px' }}>5%</h3>
              <p>{t("Exclusive Discount for")}</p>
              <p>{t("Redemption rewards ONLY")}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={expiryIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>{t('Yearly')}</h3>
              <p>{t("Tiering Expiring")}</p>
            </div>
          </div>
        </div>
        <div>
          <div className="details-card px-1 py-2 mt-3 m-auto" style={{ transform: 'translateY(0%)', width: '99%' }}>
            <div className="d-flex">
              <div>
                <img src={cardGold} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">VGold</h3>
                <Slider tooltip={{ open: false }}
                  value={
                    user?.tier?.name === 'Classic'
                      ? (user?.totalUnitsEarnedLastCycle / 501) * 100
                      : user?.tier?.name === 'Silver'
                        ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                        : 100
                  } disabled={true} />
                <p style={{ marginTop: '-5px' }} className="font-weight-bold xs-t align-right">1201</p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <div>
                <p className="small-t align-left">{user?.name}</p>
                <div className='d-flex'>
                  <img src={personIcon} className='mr-1 fit-contain' style={{ width: '12px' }} alt="" />
                  <span className='bauhaus' style={{ display: 'inline', fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</span>
                </div>
              </div>
              <div className="line"></div>
              <div>
                <p className="align-left t-grey">{t('Points')}</p>
                <h1 className='mr-1 bauhaus'>{user?.totalUnitsBalance}</h1>
              </div>
            </div>
          </div>
          <h2 className='align-left my-2'>{t('Tiering Benefits')}</h2>
          <div className="d-flex align-left" style={{ alignItems: 'center' }}>
            <img src={goldMedal} style={{ width: '25%' }} className='fit-contain' alt="" />
            <div className='ml-1'>
              <h3 className='montserrat'>VGold</h3>
              <p style={{ margin: '5px 0' }} className='t-grey'>{t('Tiering Points Required')}:</p>
              <p className='montserrat font-weight-bold'>1201 {t('Points')} - {t("above")}</p>
            </div>
          </div>
          <h3 className='align-left my-2'>{t('Privileges')}</h3>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={referralIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>10 {t('Points')}</h3>
              <p>{t('Referral Rewards')}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={birthdayIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>100 {t('Points')}</h3>
              <p>{t('Birthday Rewards')}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={discountIcon} style={{ width: '20%' }} className='fit-contain' alt="" />
            <div className='ml-1'>
              <h3 style={{ fontSize: '20px' }}>10%</h3>
              <p>{t("Exclusive Discount for")}</p>
              <p>{t("Redemption rewards ONLY")}</p>
            </div>
          </div>
          <div className="d-flex align-left my-3 pl-2" style={{ alignItems: 'center' }}>
            <img src={expiryIcon} style={{ width: '18%' }} className='fit-contain' alt="" />
            <div className='ml-2'>
              <h3 style={{ fontSize: '20px' }}>{t('Yearly')}</h3>
              <p>{t("Tiering Expiring")}</p>
            </div>
          </div>
        </div>
      </Carousel>
      <BottomBar page={'profile'} />
    </div>
  )
}

export default Tiering;