import { Navigate, useNavigate } from "react-router-dom";
import { Button, message } from "antd";
import BottomBar from "../components/BottomBar";
import TierCard from "../components/TierCard";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png';
import ConstructionModal from "../components/ConstructionModal";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, saveUser } from "../redux/slices/userSlice";
import axiosClient from "../utils/axiosClient";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const Profile = () => {
  const { t } = useTranslation()
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user)
  const [construction, setConstruction] = useState(false)
  const dispatch = useDispatch()
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  const logout = () => {
    dispatch(logoutUser());
    navigate('/login');
  }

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
          // console.log(res.data)
        }

      } catch (error) {
        // console.log(error)
        // setErrorModal(true);
        // setLoading(false);
        // setExist(true);
        message.error(error.message)
        // setError(error.response.data.error);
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
    <div id="profile-page" className="px-3" style={{ paddingBottom: '120px' }}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus" style={{fontSize: "27px"}}>{t('Profile')}</h2>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <TierCard />
      <WhatsAppHotline />

      <BottomBar page={'profile'} />
      <div onClick={() => navigate('/profile/details', { state: { dob: user?.dob } })} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Personal Details')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/allAddress')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Delivery Details')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/referral')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Refer a Friend')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/tiers')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Tiering')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => setConstruction(true)} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Badges')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/language')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Language')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/helpCenter')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Help')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <div onClick={() => navigate('/preferences')} className="d-flex mt-2 justify-content-between px-1 py-2" style={{
        boxShadow: '0px 0px 7px 0px rgba(0, 0, 0, 0.2)',
        borderRadius: '20px'
      }}>
        <p className="montserrat-14" style={{ fontWeight: '600' }}>{t('Preferences')}</p>
        <img src={backArrow} className="fit-contain" style={{ rotate: '180deg' }} alt="" />
      </div>
      <Button className="landing-btn montserrat" style={{fontSize: "18px"}} onClick={logout}>{t('Logout')}</Button>
      <ConstructionModal construction={construction} setConstruction={setConstruction} />
    </div>
  )
}

export default Profile