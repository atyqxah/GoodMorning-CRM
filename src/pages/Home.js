import { Slider, Select } from 'antd';
import banner from '../assets/Mask group.png';
import gmLogo from '../assets/icons/Layer_1(1).png';
import personIcon from '../assets/icons/kk.png';
import coin from '../assets/icons/Group 21(1).png';
import pointShopImg from '../assets/icons/Group 38249.png';
import referImg from '../assets/icons/Group 38248.png';
import badgesImg from '../assets/icons/Group 38247.png';
import redPacket from '../assets/icons/ezgif.com-crop.gif';
import tngLogoMini from '../assets/icons/MicrosoftTeams-image (8) 1.png';
import checkIcon from '../assets/icons/Icon(2).png'
import processIcon from '../assets/icons/Icon(3).png'
import plusIcon from '../assets/icons/Icon(4).png'
import ewalletImg from '../assets/MicrosoftTeams-image (8) 1(1).png'
import cookwareImg from '../assets/image 70(2).png'
import pediasureImg from '../assets/Frame 2608163.png'
import BottomBar from '../components/BottomBar';
import { useState } from 'react';
import ConstructionModal from '../components/ConstructionModal';
import { useNavigate } from 'react-router-dom';
import { homeArr } from '../utils/rewardsArr';

console.log(homeArr)

const Home = () => {
  const navigate = useNavigate()
  const [construction, setConstruction] = useState(false);

  const handleChange = (value) => {

  }

  return (
    <div id='home-page' style={{ overflowY: 'scroll' }} >
      <img src={banner} className='full-width fit-contain' alt="" />
      <div className="pos-rel home-content">
        <div className="px-3">
          <div className="details-card px-1 py-2">
            <div className="d-flex">
              <div>
                <img src={gmLogo} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">Lisa Ismail</h3>
                <Slider tooltip={{ open: false }} value={50} disabled={true} />
                <p style={{ marginTop: '-5px', fontWeight: "600" }} className="t-lgrey xs-t align-right">250 more to GOLD</p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <img src={personIcon} className='fit-contain' style={{ width: '12px' }} alt="" />
              <span className='bauhaus ml-2' style={{ fontSize: '20px', alignSelf: 'center' }}>12354611345</span>
              <div className="line"></div>
              <img src={coin} className='fit-contain' style={{ alignSelf: 'end', width: '32px', marginLeft: 'auto' }} alt="" />
              <h1 className='ml-1 bauhaus'>589</h1>
            </div>
          </div>
        </div>
        <div className="d-flex px-3 justify-content-between">
          <div onClick={() => navigate('/pointShop', { state: 'point' })} className="features-container"><img src={pointShopImg} alt="" /></div>
          <div onClick={() => setConstruction(true)} className="features-container"><img src={referImg} alt="" /></div>
          <div onClick={() => setConstruction(true)} className="features-container"><img src={badgesImg} alt="" /></div>
          <div className="features-container"><img src={redPacket} style={{ width: '50px' }} alt="" /></div>
        </div>
        <div style={{ marginTop: '5px' }} className='px-3 d-flex justify-content-between small-t align-center'>
          <p>Point Shop</p>
          <p style={{ marginRight: '5px' }}>Refer & Earn</p>
          <p>Badges</p>
          <p>Spend & Win</p>
        </div>
        <div className='grey-box px-3'>
          <div className="mt-1 d-flex">
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>My Submissions</h2>
            <Select
              defaultValue="January"
              style={{
                marginLeft: 'auto',
                // fontSize: '14px',
                fontWeight: 600,
                width: 90,
              }}
              onChange={handleChange}
              options={[
                {
                  value: 'jan',
                  label: 'January',
                },
                {
                  value: 'feb',
                  label: 'February',
                },
                {
                  value: 'mar',
                  label: 'March',
                },
                {
                  value: 'apr',
                  label: 'April',
                },
                {
                  value: 'may',
                  label: 'May',
                },
                {
                  value: 'jun',
                  label: 'June',
                },
                {
                  value: 'jul',
                  label: 'July',
                },
                {
                  value: 'aug',
                  label: 'August',
                },
                {
                  value: 'sep',
                  label: 'September',
                },
                {
                  value: 'oct',
                  label: 'October',
                },
                {
                  value: 'nov',
                  label: 'November',
                },
                {
                  value: 'dec',
                  label: 'December',
                },
              ]}
            />
          </div>
          <div className="d-flex mt-1 xs-t" style={{ alignItems: 'center', justifyContent: 'center' }}>
            <span className='small-t no-wrap'>Redeem RM5 </span>
            <img className='fit-contain align-center' src={tngLogoMini} alt="" />
            <span className='no-wrap small-t'>eWallet Credit for every Purchase*</span>
          </div>
          <div className="d-flex justify-content-between">
            <div className="status-container"><img style={{ width: '16px' }} src={checkIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Approved</span></div>
            <div className="status-container"><img style={{ width: '16px' }} src={processIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Pending</span></div>
            <div className="status-container"><img style={{ width: '16px' }} src={plusIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Upload New</span></div>
          </div>
          <p className='xs-t t-lgrey'>*Upon spending RM50 in single receipt</p>
          <p className='xs-t t-lgrey'>*Maximum three (3) redemptions per month</p>
          <p className='xs-t t-lgrey t-underline mb-1'>*Terms & Conditions apply</p>
        </div>
        <div className="d-flex px-2">
          <h2 style={{ fontSize: '20px', fontWeight: '600' }} className='mt-1'>Popular Rewards</h2>
          <span className="cursor-pointer t-lgrey xs-t mt-2" style={{ marginLeft: 'auto' }}>View All</span>
        </div>
        <div className="x-scrolling d-flex px-2 mt-2 pb-5">
          {homeArr && homeArr.length
            ? homeArr.map((e, i) => {
              return (
                <div key={i} className="mr-1 mt-1">
                  <div className="reward">
                    <div className="img-container">
                      <img
                        style={{
                          objectFit: "contain",
                          borderRadius: "10px",
                          width: "90%",
                        }}
                        src={e.image}
                        alt=""
                      />
                    </div>
                    <p className="align-left font-weight-bold small-t">{e.name}</p>
                    <p className="align-left font-weight-boldish t-grey mb-1" style={{ marginTop: '5px', fontSize: '10px' }}>
                      {e.desc}
                    </p>
                    <div className="d-flex justify-content-between">
                      <span className='align-left xs-t'>{e.points} pts</span>
                      <div className="plus-btn"><span className='big-t' style={{ marginBottom: '3px' }}>+</span></div>
                    </div>
                  </div>
                </div>
                // <div className="mr-1 mt-1">
                //   <div className="reward">
                //     <div className="img-container">
                //       <img
                //         style={{
                //           objectFit: "contain",
                //           borderRadius: "10px",
                //           width: "90%",
                //         }}
                //         src={cookwareImg}
                //         alt=""
                //       />
                //     </div>
                //     <p className="align-left font-weight-bold small-t">Cookware</p>
                //     <p className="align-left font-weight-boldish t-grey mb-1" style={{ marginTop: '5px', fontSize: '10px' }}>
                //       5-piece Cookware Set
                //     </p>
                //     <div className="d-flex justify-content-between">
                //       <span className='align-left xs-t'>50 pts</span>
                //       <div className="plus-btn"><span className='big-t' style={{ marginBottom: '3px' }}>+</span></div>
                //     </div>            </div>
                // </div>
                // <div className="mr-1 mt-1">
                //   <div className="reward">
                //     <div className="img-container">
                //       <img
                //         style={{
                //           objectFit: "contain",
                //           borderRadius: "10px",
                //           width: "90%",
                //         }}
                //         src={pediasureImg}
                //         alt=""
                //       />
                //     </div>
                //     <p className="align-left font-weight-bold small-t">GSure</p>
                //     <p className="align-left font-weight-boldish t-grey mb-1" style={{ marginTop: '5px', fontSize: '10px' }}>
                //       7 Satchets (60g)
                //     </p>
                //     <div className="d-flex justify-content-between">
                //       <span className='align-left xs-t'>50 pts</span>
                //       <div className="plus-btn"><span className='big-t' style={{ marginBottom: '3px' }}>+</span></div>
                //     </div>
                //   </div>
                // </div>
              )
            }) : null}
          <br />
        </div>
      </div>
      <ConstructionModal setConstruction={setConstruction} construction={construction} />
      <BottomBar />
    </div>
  )
}

export default Home;