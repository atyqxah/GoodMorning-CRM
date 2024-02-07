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
          console.log(res.data)
        }

      } catch (error) {
        console.log(error)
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
          <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">V{user?.tier?.name}</h3>
          <Slider tooltip={{ open: false }} value={
            user?.tier?.name === 'Classic'
              ? (user?.totalUnitsEarnedLastCycle / 501) * 100
              : user?.tier?.name === 'Silver'
                ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                : 100
          } disabled={true} />
          <p style={{ marginTop: '-5px' }} className="font-weight-bold xs-t align-right">{user?.totalUnitsBalance}{user?.tier?.name === 'Classic' ? '/501'
            : user?.tier?.name === 'Silver'
              ? '/1201' : '1201'
          }</p>
        </div>
      </div>
      <div className="d-flex mt-1">
        <div>
          <p className="t-lgrey small-t align-left">{user?.name}</p>
          <img src={personIcon} className='fit-contain' style={{ width: '12px' }} alt="" />
          <span className='bauhaus ml-2' style={{ fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</span>
        </div>
        <div className="line"></div>
        <div>
          <p className="align-left t-grey">{t('Points')}</p>
          <h1 className='mr-1 bauhaus'>{user?.totalUnitsBalance}</h1>
        </div>
      </div>
    </div>
  )
}

export default TierCard