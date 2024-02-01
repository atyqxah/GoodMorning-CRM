import { useState } from "react";
import bottomBlob from '../assets/Ellipse 2.png'
import topBlob from '../assets/Ellipse 1.png'
import slide1 from '../assets/Mobile login-pana 1.png'
import slide2 from '../assets/asset 2.png'
import slide3 from '../assets/Layer_1.png'
import { Button } from 'antd';
import { useNavigate } from "react-router-dom";
import helpline from '../assets/icons/Group 38240.png';

const Landing = () => {
  const [slide, setSlide] = useState(1);
  const navigate = useNavigate();

  return (
    <div id="landing-page" className="pos-rel">
      <img src={topBlob} className="top-blob" alt="" />
      <div className="content-container">
        {slide === 1 ?
          <>
            <img src={slide1} alt="" />
            {/* <div className="right-triangle" onClick={() => {
              setSlide(slide + 1)
            }}></div> */}
            <p className="bauhaus" style={{ fontSize: '34px' }}>Welcome</p>
            <p className="mt-2 small-t">You’re about to embark on the journey to earn points and redeem exciting rewards!​</p>
          </> : null}
        <div className="fixed-whatsapp">
          <a href="https://wa.me/+60132687861" target="_blank">
            <img
              src={helpline}
              alt="whatsapp"
              style={{ objectFit: "contain", height: "4rem" }}
            />
          </a>
        </div>
        {slide === 2 ?
          <>
            {/* <div className="left-triangle" onClick={() => {
              if (slide > 1) {
                setSlide(slide - 1)
              }
            }}></div> */}
            <img style={{ width: '72%', marginTop: '10%' }} src={slide2} alt="" />
            {/* <div className="right-triangle" onClick={() => {
              if (slide < 3) {
                setSlide(slide + 1)
              }
            }}>
            </div>*/}
            <p className="bauhaus" style={{ fontSize: '34px' }}>Upload Receipt</p>
            <p className="mt-2 small-t">Upload receipt by purchasing any GoodMorning products​</p>
          </> : null}
        {slide === 3 ?
          <>
            {/* <div className="left-triangle" onClick={() => {
              if (slide >= 1) {
                setSlide(slide - 1)
              }
            }}></div> */}
            <img style={{ width: '72%', marginTop: '10%' }} src={slide3} alt="" />
            <p className="bauhaus" style={{ fontSize: '34px' }}>Collect Points</p>
            <p className="mt-2 small-t">Collect more points to unlock the tier and redeem exciting rewards!​</p>
          </> : null}
        <Button className="landing-btn"
          onClick={() => {
            if (slide < 3) setSlide(slide + 1);
            else navigate('/login')
          }}>
          {slide < 3 ? 'Next' : 'Get Started'}
        </Button>
      </div>
      {/* <img src={bottomBlob} className="bottom-blob" alt="" /> */}
    </div >
  )
}

export default Landing;