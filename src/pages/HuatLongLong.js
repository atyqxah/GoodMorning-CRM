import React, { useState } from 'react';
import { Carousel } from 'antd';
import HuatHeader from '../assets/HuatHeader.png';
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
    const navigate = useNavigate();

    const handleTabClick = () => {
        setActiveTab(activeTab === 'prize' ? 'howToWin' : 'prize');
    };

    return (
        <div style={{ background: 'radial-gradient(58.86% 76.52% at 50% 50%, #D1382E 44%, #CF352D 45%, #C12027 64%, #B81424 82%, #B61023 100%)' }}>
            <img src={HuatHeader} style={{ width: '100%' }} />
            <img src={HuatLine} style={{ width: '100%', marginTop: '-11px' }} />
            <img src={YourLucky} style={{ width: '90%' }} />

            <div className="buttonContainer" onClick={handleTabClick}>
                {activeTab === 'prize' ? (
                    <img src={PrizesBtn} alt="Prize" style={{ width: '70%'}} />
                ) : (
                    <img src={HowToWinBtn} alt="How to Win" style={{ width: '70%'}} />
                )}
            </div>

            <div className="scrollBackground">
                {activeTab === 'prize' && <img src={ContentOnly} style={{ width: '250px', marginTop: '100px' }} />}
            </div>

            <div className="smallScrollBackground">
                {activeTab === 'howToWin' && (
                    <div className='test-carousel'>
                        <Carousel>
                            <div>
                                <img src={Step1} style={{ width: '250px', marginTop: '100px' }} />
                            </div>
                            <div>
                                <img src={Step2} style={{ width: '250px', marginTop: '100px' }} />
                            </div>
                            <div>
                                <img src={Step3} style={{ width: '250px', marginTop: '100px' }} />
                            </div>
                        </Carousel>
                        <img onClick={() => navigate('/upload')} src={HuatBtn} style={{width: '60%', marginBottom: '20px', marginTop: '20px'}} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default HuatLongLong;
