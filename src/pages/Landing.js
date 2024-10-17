import { useState } from "react";
import topBlob from '../assets/Ellipse 1.png'
import slide1 from '../assets/Mobile login-pana 1.png'
import slide2 from '../assets/asset 2.png'
import slide3 from '../assets/Layer_1.png'
import { Button } from 'antd';
import { useNavigate, useLocation } from "react-router-dom";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const Landing = () => {
  const [slide, setSlide] = useState(1);
  const navigate = useNavigate();
  const location = useLocation()
  const urlQuery = location.search;
  const { t, i18n } = useTranslation();
  return (
    <div id="landing-page" className="pos-rel">
      <img src={topBlob} className="top-blob" alt="" />
      <div className="content-container">
        {slide === 1 ?
          <>
            <img src={slide1} alt="" />
            <p className="bauhaus" style={{ fontSize: '36px' }}>{t("Welcome")}</p>
            <p className="mt-2 small-t montserrat" style={{fontSize: "14px", width: "90%", margin: "0 auto"}}>{t("Landing1")}​</p>
          </> : null}
        <WhatsAppHotline />

        {slide === 2 ?
          <>
            <img style={{ width: '72%', marginTop: '10%' }} src={slide2} alt="" />
            <p className="bauhaus" style={{ fontSize: '36px' }}>{t("Upload Receipt")}</p>
            <p className="mt-2 small- montserrat" style={{fontSize: '14px'}}>{t("Landing2")}​</p>
          </> : null}
        {slide === 3 ?
          <>
            <img style={{ width: '72%', marginTop: '10%' }} src={slide3} alt="" />
            <p className="bauhaus" style={{ fontSize: '36px' }}>{t('Collect Points')}</p>
            <p className="mt-2 small-t montserrat" style={{fontSize: "14px"}}>{t("Landing3")}​</p>
          </> : null}
        <Button className="landing-btn montserrat"
         style={{fontSize: slide < 3 ? "16px" : "18px"}}
          onClick={() => {
            if (slide < 3) setSlide(slide + 1);
            else navigate("/login" + urlQuery);
          }}>
          {slide < 3 ? t('Next') : t('Get Started')}
        </Button>
      </div>
    </div >
  )
}

export default Landing;