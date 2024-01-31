import { useNavigate } from 'react-router-dom';
import successImg from '../assets/Group 1(2).png'
import { Button } from 'antd';
import BottomBar from '../components/BottomBar';
import { useEffect } from 'react';
import helpline from '../assets/icons/Group 38240.png';

const RedeemSuccess = () => {
  const navigate = useNavigate();
  const localtoken = localStorage.getItem('user-token');

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])


  return (
    <div id="redeem-success-page" className="center-content">
      <div>
        <img src={successImg} style={{ paddingTop: '80px' }} className="half-width" alt="" />
        <div className="fixed-whatsapp" style={{ top: '35%' }}>
          <a href="https://wa.me/+60132687861" target="_blank">
            <img
              src={helpline}
              alt="whatsapp"
              style={{ objectFit: "contain", height: "4rem" }}
            />
          </a>
        </div>
        <h2 className='t-orange mt-1'>Success.</h2>
        <p className='font-weight-bold my-2'>You have successfully completed your redemption.</p>
        <Button className='landing-btn' style={{ marginTop: '150px' }} onClick={() => navigate('/pointShop')}>
          Go to Rewards
        </Button>
        <BottomBar page={'pointShop'} />
      </div>
    </div>
  )
}
export default RedeemSuccess;

