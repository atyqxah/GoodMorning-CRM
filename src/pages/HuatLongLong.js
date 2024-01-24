import React, { useState } from 'react';
import { Carousel } from 'antd';
import HuatHeader from '../assets/Group 4.png';
import WhiteArrow from '../assets/icons/Combined Shape(2).png'
import HuatLine from '../assets/HuatLine.png';
import YourLucky from '../assets/YourLucky.png';
import ContentOnly from '../assets/contentOnly.png';
import Step1 from '../assets/Step1.png';
import Step2 from '../assets/Step2.png';
import Step3 from '../assets/Step3.png';
import HuatBtn from '../assets/HuatBtn.png';
import PrizesBtn from '../assets/PrizesBtn.png';
import HowToWinBtn from '../assets/HowToWinBtn.png';
import { useNavigate } from 'react-router-dom';

const HuatLongLong = () => {
    const [activeTab, setActiveTab] = useState('prize');
    const [slide, setSlide] = useState(1)
    const navigate = useNavigate();

    console.log(slide)

    return (
        <div className='pb-4 pos-rel' style={{ background: 'radial-gradient(58.86% 76.52% at 50% 50%, #D1382E 44%, #CF352D 45%, #C12027 64%, #B81424 82%, #B61023 100%)' }}>
            <img src={HuatHeader} className='full-width' />
            <img onClick={() => navigate(-1)} src={WhiteArrow} className='pos-abs' style={{ left: '5%', top: '4%', width: '16px' }} />
            <img src={HuatLine} className='full-width' style={{ marginTop: '-11px' }} />
            <img src={YourLucky} style={{ width: '90%' }} />


            {activeTab === 'prize' ? <div className="scrollBackground">
                <div className="buttonContainer">
                    {activeTab === 'prize' ? (
                        <img onClick={() => setActiveTab('howToWin')} src={PrizesBtn} alt="Prize" style={{ width: '70%' }} />
                    ) : (
                        <img onClick={() => setActiveTab('prize')} src={HowToWinBtn} alt="How to Win" style={{ width: '70%' }} />
                    )}
                </div>
                {activeTab === 'prize' && <img src={ContentOnly} style={{ width: '250px', marginTop: '100px' }} />}
            </div>
                : null}
            {activeTab === 'howToWin' ? <div className="smallScrollBackground pos-rel">
                <div className="buttonContainer mb-5">
                    {activeTab === 'howToWin' ? (
                        <img onClick={() => setActiveTab('prize')} src={HowToWinBtn} alt="How to Win" style={{ width: '70%' }} />
                    ) : (
                        <img onClick={() => setActiveTab('howToWin')} src={PrizesBtn} alt="Prize" style={{ width: '70%' }} />
                    )}
                </div>
                {slide === 1 ?
                    <div>
                        <img src={Step1} style={{ width: '250px', marginTop: '20px' }} />
                        <div onClick={() => { if (slide === 1) setSlide(slide + 1) }} className='right-triangle-hll'></div>
                    </div>
                    : null}
                {slide === 2 ?
                    <div>
                        <div onClick={() => { if (slide === 2) setSlide(slide - 1) }} className='left-triangle-hll'></div>
                        <img src={Step2} style={{ width: '250px', marginTop: '20px' }} />
                        <div onClick={() => { if (slide === 2) setSlide(slide + 1) }} className='right-triangle-hll'></div>
                    </div>
                    : null}
                {slide === 3 ?
                    <div>
                        <div onClick={() => { if (slide === 3) setSlide(slide - 1) }} className='left-triangle-hll'></div>
                        <img src={Step3} style={{ width: '250px', marginTop: '20px' }} />
                    </div> : null}

                <img onClick={() => navigate('/upload')} src={HuatBtn} style={{ width: '60%', marginBottom: '20px', marginTop: '20px' }} />
            </div> : null}
        </div>
    );
};

export default HuatLongLong;
