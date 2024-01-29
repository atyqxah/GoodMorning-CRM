import React, { useEffect, useState } from 'react';
import { Carousel, message } from 'antd';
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
import { saveReceipts } from '../redux/slices/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';

const HuatLongLong = () => {
    const localtoken = localStorage.getItem('user-token')
    const { receipts } = useSelector((state) => state.user);
    const dispatch = useDispatch()
    const [activeTab, setActiveTab] = useState('prize');
    const [slide, setSlide] = useState(1)
    const navigate = useNavigate();
    const [luckyDrawEntry, setLuckyDrawEntry] = useState(0)
    const campaignId = process.env.REACT_APP_CAMPAIGN_ID;
    const doublePointsCampaignId =
        'd79ffd4f-cde4-427d-b454-9a8426c2eab9';

    useEffect(() => {
        if (!localtoken) navigate('/landing')
    }, [])

    useEffect(() => {
        const checkSubmissionDetails = async () => {
            try {
                const res = await axiosClient.get(`/submissions?campaignId=${campaignId}`);
                let normalReceipts = res.data.getFinalSubmissionInfo;
                const doubleRes = await axiosClient.get(`/submissions?campaignId=${doublePointsCampaignId}`);
                if (doubleRes && doubleRes.data.getFinalSubmissionInfo.length) {

                    for (let i = 0; i < doubleRes.data.getFinalSubmissionInfo.length; i++) {
                        normalReceipts.push(doubleRes.data.getFinalSubmissionInfo[i])
                    }
                }
                dispatch(saveReceipts(normalReceipts))
            } catch (e) {
                console.error(e)
                message.error(e.message);
            }
        };
        checkSubmissionDetails();
    }, []);

    useEffect(() => {
        if (receipts && receipts.length) {
            console.log(receipts)
            const luckyDraw = receipts.filter((e) => e.getSubmissionInfo.receipts[0].status === 'APPROVED' && parseInt(e.getSubmissionInfo.receipts[0].amount) >= 80)
            setLuckyDrawEntry(luckyDraw.length)
        }
    }, [receipts])

    console.log(receipts)

    return (
        <div className='pb-4 pos-rel' style={{ background: 'radial-gradient(58.86% 76.52% at 50% 50%, #D1382E 44%, #CF352D 45%, #C12027 64%, #B81424 82%, #B61023 100%)' }}>
            <img src={HuatHeader} className='full-width' />
            <img onClick={() => navigate(-1)} src={WhiteArrow} className='pos-abs' style={{ left: '5%', top: '4%', width: '16px' }} />
            <img src={HuatLine} className='full-width' style={{ marginTop: '-11px' }} />
            <div className='pos-rel'>
                <img src={YourLucky} style={{ width: '90%' }} />
                <h1 className='t-white pos-abs' style={{ right: luckyDrawEntry > 0 ? '23%' : '25%', top: '40%' }}>{luckyDrawEntry > 0 ? `+${luckyDrawEntry}` : luckyDrawEntry}</h1>
            </div>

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
