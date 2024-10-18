import { useNavigate } from 'react-router-dom';
import successImg from '../assets/Group 1(2).png'
import { Button } from 'antd';
import BottomBar from '../components/BottomBar';
import { useEffect } from 'react';
import WhatsAppHotline from "../components/HotlineButton";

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
        <WhatsAppHotline />

        <h2 className='t-orange mt-1 montserrat' style={{fontSize: "32px"}}>Success.</h2>
        <p className='font-weight-bold my-2 montserrat-16'>You have successfully completed your redemption.</p>
        <Button className='landing-btn montserrat' style={{ marginTop: '150px', fontSize: "18px" }} onClick={() => navigate('/pointShop')}>
          Go to Rewards
        </Button>
        <BottomBar page={'pointShop'} />
      </div>
    </div>
  )
}
export default RedeemSuccess;

