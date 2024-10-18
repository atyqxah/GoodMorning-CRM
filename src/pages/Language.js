
import { useNavigate } from 'react-router-dom';
import backArrow from '../assets/icons/Combined Shape(1).png';
import WhatsAppHotline from '../components/HotlineButton';
import { useEffect, useState } from 'react';
import selectedLanguageTick from '../assets/icons/Path 2.png'
import BottomBar from '../components/BottomBar';
import { useTranslation } from 'react-i18next';

const Language = ({ setLang, lang }) => {
  const { t } = useTranslation()
  // const [lang, setLang] = useState(localStorage.getItem('language') ? localStorage.getItem('language') : 'en');
  const navigate = useNavigate();
  const localtoken = localStorage.getItem('user-token')

  useEffect(() => {
    if(!localtoken){
      navigate('/landing')
    }
  }, [])

  const changeLang = (language) => {
    localStorage.setItem('language', language)
    setLang(language)
  }

  return (
    <div id="language-page" className='px-2'>
      <div className="d-flex mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 style={{ marginLeft: '85px' }} className=" bauhaus-27">{t('Language')}</h2>
      </div>
      <WhatsAppHotline />
      <div onClick={() => changeLang('en')} className='d-flex justify-content-between cursor-pointer py-1 mt-3' style={{ borderBottom: '1px solid #dfdfdf' }}>
        <span className="montserrat" style={{fontSize: "18px"}}>English</span>
        {lang === 'en' ? <img src={selectedLanguageTick}
          style={{ width: '20px' }}
          className='fit-contain' alt="" /> : null}
      </div>
      <div onClick={() => changeLang('bm')} className='d-flex justify-content-between cursor-pointer py-1 mt-1' style={{ borderBottom: '1px solid #dfdfdf' }}>
        <span className="montserrat" style={{fontSize: "18px"}}>Bahasa Melayu</span>
        {lang === 'bm' ? <img src={selectedLanguageTick}
          style={{ width: '20px' }}
          className='fit-contain' alt="" /> : null}
      </div>
      <div onClick={() => changeLang('cn')} className='d-flex justify-content-between cursor-pointer py-1 mt-1' style={{ borderBottom: '1px solid #dfdfdf' }}>
        <span className="montserrat" style={{fontSize: "18px"}}>中文</span>
        {lang === 'cn' ? <img src={selectedLanguageTick}
          style={{ width: '20px' }}
          className='fit-contain' alt="" /> : null}
      </div>
      <BottomBar />
    </div>
  )
}

export default Language;