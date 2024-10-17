import { useDispatch, useSelector } from 'react-redux';
import gmLogo from '../assets/icons/Layer_1(1).png';
import personIcon from '../assets/icons/kk.png';
import { Slider } from "antd";
import axiosClient from '../utils/axiosClient';
import { saveUser } from '../redux/slices/userSlice';
import { useEffect, useState } from 'react';
import cardGold from '../assets/icons/Layer_1(7).png';
import cardClassic from '../assets/icons/Layer_1(5).png';
import { useTranslation } from 'react-i18next';

const TierCard = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.user);
  const [error, setError] = useState('')

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get('/users/details');

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo))
        }

      } catch (error) {
        console.error(error)
        setError(error.response.data.error);
      }
    };
    check()
  }, [])

  return (
    <div className="details-card px-1 py-2 mt-3" style={{ transform: 'translateY(0%)' }}>
      <div className="d-flex">
        <div>
          <img src={user?.tier?.name === 'Classic' ? cardClassic : user?.tier?.name === 'Silver' ? gmLogo : cardGold} className='fit-contain' alt="" />
        </div>
        <div className='ml-2 full-width'>
          <h3 style={{ fontSize: '16px' }} className="montserrat align-left">V{user?.tier?.name}</h3>
          <Slider tooltip={{ open: false }} value={
            user?.tier?.name === 'Classic'
              ? (user?.totalUnitsEarnedLastCycle / 501) * 100
              : user?.tier?.name === 'Silver'
                ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                : 100
          } disabled={true} />
          <p style={{ marginTop: '-5px', fontSize: "12px" }} className="font-weight-bold xs-t align-right montserrat">{user?.totalUnitsBalance}{user?.tier?.name === 'Classic' ? '/501'
            : user?.tier?.name === 'Silver'
              ? '/1201' : '1201'
          }</p>
        </div>
      </div>
      <div className="d-flex mt-1" >
        <div className="d-flex" style={{flexDirection: "column", justifyContent: "space-between"}}> 
          <p className="t-lgrey small-t align-left montserrat" style={{fontSize: "14px"}}>{user?.name}</p>
          <div style={{display: "flex", justifyContent:"center"}}>
          <img src={personIcon} className='fit-contain' style={{ width: '12px' }} alt="" />
          <h1 className='bauhaus ml-2' style={{ fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</h1>
          </div>
        </div>
        <div className="line"></div>
        <div>
          <p className="align-left t-grey montserrat" style={{fontSize: "14px"}}>{t('Points')}</p>
          <h1 className='mr-1 bauhaus' style={{fontSize: "36px", lineHeight: "1"}}>{user?.totalUnitsBalance}</h1>
        </div>
      </div>
    </div>
  )
}

export default TierCard