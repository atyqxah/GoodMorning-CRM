import homeIcon from '../assets/icons/home.png'
import rewardsIcon from '../assets/icons/Group(7).png'
import uploadIcon from '../assets/icons/Vector(7).png'
import historyIcon from '../assets/icons/g2037.png'
import profileIcon from '../assets/icons/g362.png'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const BottomBar = ({ page }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [activePage, setActivePage] = useState(page ? page : '');

  const navClick = (page) => {
    if (page === 'home') {
      setActivePage('home')
      navigate('/home')
    } else if (page === 'pointShop') {
      setActivePage('pointShop')
      navigate('/pointShop')
    } else if (page === 'upload') {
      setActivePage('upload')
      navigate('/upload')
    } else if (page === 'history') {
      setActivePage('history')
      navigate('/history')
    } else if (page === 'profile' || page === 'tiers' || page === 'addAddress') {
      // console.log('hello')
      setActivePage('profile')
      navigate('/profile')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div id="bottom-bar" className="d-flex justify-content-between">
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'home' ? 'orange-bubble-nav' : null}`} onClick={() => navClick('home')}>
            <img src={homeIcon} alt="" />
          </div>
          <p>{t('Home')}</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'pointShop' ? 'orange-bubble-nav' : null}`} onClick={() => navClick('pointShop')}>
            <img src={rewardsIcon} alt="" />
          </div>
          <p>{t('Rewards')}</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'upload' ? 'orange-bubble-nav' : null}`} onClick={() => navClick('upload')}>
            <img src={uploadIcon} alt="" />
          </div>
          <p>{t('Upload Receipt')}</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'history' ? 'orange-bubble-nav' : null}`} onClick={() => navClick('history')}>
            <img src={historyIcon} alt="" />
          </div>
          <p>{t('History')}</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'profile' ? 'orange-bubble-nav' : null}`} onClick={() => navClick('profile')}>
            <img src={profileIcon} alt="" />
          </div>
          <p>{t('Profile')}</p>
        </div>
      </div >
    </div>
  )
}

export default BottomBar;