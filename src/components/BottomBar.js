import homeIcon from '../assets/icons/home.png'
import rewardsIcon from '../assets/icons/Group(7).png'
import uploadIcon from '../assets/icons/Vector(7).png'
import historyIcon from '../assets/icons/g2037.png'
import profileIcon from '../assets/icons/g362.png'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const BottomBar = () => {
  const navigate = useNavigate()
  const url = useLocation()
  const [activePage, setActivePage] = useState(url ? url.pathname.split('/')[1] : '');
  console.log(url.pathname.split('/')[1])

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
      console.log('hello')
      setActivePage('profile')
      navigate('/profile')
    }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div id="bottom-bar" className="d-flex justify-content-between">
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'home' ? 'orange-bubble' : null}`} onClick={() => navClick('home')}>
            <img src={homeIcon} alt="" />
          </div>
          <p>Home</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'pointShop' || activePage === 'reward' || activePage === 'success' ? 'orange-bubble' : null}`} onClick={() => navClick('pointShop')}>
            <img src={rewardsIcon} alt="" />
          </div>
          <p>Rewards</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'upload' ? 'orange-bubble' : null}`} onClick={() => navClick('upload')}>
            <img src={uploadIcon} alt="" />
          </div>
          <p>Upload Receipt</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'history' ? 'orange-bubble' : null}`} onClick={() => navClick('history')}>
            <img src={historyIcon} alt="" />
          </div>
          <p>History</p>
        </div>
        <div className='center-grid'>
          <div className={`cursor-pointer ${activePage === 'profile' ? 'orange-bubble' : null}`} onClick={() => navClick('profile')}>
            <img src={profileIcon} alt="" />
          </div>
          <p>Profile</p>
        </div>
      </div >
    </div>
  )
}

export default BottomBar;