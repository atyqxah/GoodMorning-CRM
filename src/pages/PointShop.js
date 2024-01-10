import { useEffect, useState } from 'react';
import coin from '../assets/icons/Group 21(1).png';
import BottomBar from '../components/BottomBar';
import { pointsArr, voucher } from '../utils/rewardsArr';
import { Button, message } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import clipboard from '../assets/icons/copy.png';
import successIcon from '../assets/icons/Frame 22442.png';

const PointShop = () => {
  const location = useLocation()
  const [tab, setTab] = useState(location.state ? location.state : 'reward');
  const [spay, setSpay] = useState(false);
  const [copyModal, setCopyModal] = useState(false);
  const navigate = useNavigate();

  return (
    <div id="pointShop-page">
      <div className='px-4 align-left t-orange'>
        <h3 className="mt-5 bauhaus">My Points</h3>
        <img style={{ width: '56px' }} className='mt-1 fit-contain' src={coin} alt="" />
        <h1 className='mt-1 ml-1 bauhaus' style={{ display: 'inline', fontSize: '64px' }}>589</h1>
      </div>
      <div className="d-flex font-weight-bold m-auto t-orange mt-2" style={{ width: '90%', justifyContent: 'center' }}>
        <div onClick={() => setTab('point')} className={`point-tab ${tab === 'point' ? 'selected-tab' : ''}`}>Point Shop</div>
        <div onClick={() => setTab('reward')} style={{ marginLeft: '5px' }} className={`point-tab ${tab === 'reward' ? 'selected-tab' : ''}`}>My Rewards</div>
      </div>
      {tab === 'point' ?
        <div className="point-rewards pt-2">
          <div style={{ height: '100vh', width: '25%' }}>
            <ul className='full-width'>
              <li className='pb-3 t-lgrey'>All</li>
              <li className='pb-3 t-lgrey'>E-Wallet</li>
              <li className='pb-3 t-lgrey'>Product</li>
              <li className='pb-3 t-lgrey'>Refill Pack</li>
            </ul>
          </div>
          <div style={{ flexGrow: '1' }} className='px-2'>
            {pointsArr && pointsArr.length
              ? pointsArr.map((e, i) => {
                return (
                  <div key={i} className="mb-1" >
                    <div className='d-flex px-1 py-2 reward-points' style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0px 0px 4px 0px #00000040' }} onClick={() => navigate('/reward/info', { state: e })}>
                      <div>
                        <img
                          style={{
                            objectFit: "contain",
                            borderRadius: "10px",
                            width: "72px",
                          }}
                          src={e.image}
                          alt=""
                        />
                      </div>
                      <div className='pl-1' style={{ flexGrow: '1' }}>
                        <p className="align-left font-weight-bold small-t">{e.name}</p>
                        <p className="align-left font-weight-boldish t-grey" style={{ marginTop: '5px', fontSize: '10px' }}>
                          {e.desc}
                        </p>
                        <div className="d-flex half-width justify-content-between" style={{ width: '65%' }}>
                          <span className='align-left xs-t'>{e.points} pts</span>
                          <div className="plus-btn small"><span className='small-t' style={{ marginBottom: '3px' }}>+</span></div>
                        </div>
                      </div>
                    </div>
                  </div>)
              }) : null}
          </div>
        </div>
        :
        <div className='submission-rewards px-3 pt-2' style={{ background: '#fff3ed', height: '100vh' }}>
          {voucher && voucher.length
            ? voucher.map((e, i) => {
              return (
                <div key={i} className="reward-card">
                  <div onClick={() => navigate('/redeem/details', { state: e })} className="d-flex justify-content-between">
                    <img
                      style={{ width: "64px" }}
                      className="fit-contain"
                      src={e.image}
                      alt=""
                    />
                    <div style={{ width: "60%" }} className="mr-0 ml-1">
                      <h3 className="montserrat font-weight-bold align-left">
                        RM{e.value} {e.type}
                      </h3>
                      <p
                        className="t-blk align-left xs-t"
                      >
                        {e.type} eWallet Reload PIN valued at RM{e.value}.
                      </p>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between mt-1">
                    <div>
                      <p className="xs-t mt-2 t-grey">exp. March 23</p>
                    </div>
                    <div
                      style={{ margin: "auto 0", width: '40%' }}
                    >
                      <div
                        className="px-1 py-1 center-content cursor-pointer t-white"
                        style={{
                          backgroundColor: "#fe5000",
                          borderRadius: "8px",
                        }}
                        onClick={() => {
                          if (e.type !== "sPay") {
                            navigator.clipboard.writeText(e.code);
                            setCopyModal(true)
                            setTimeout(() => {
                              setCopyModal(false);
                            }, 3000);
                          }
                        }}
                      >
                        {e.type === "sPay" ?
                          e.sPayFullName &&
                            e.sPayIC &&
                            e.sPayMobileNo &&
                            e.sPayUsername ? <p
                              // onClick={() => {
                              //   navigate('/credits', { state: { amount: e.amount, reward: e.type, brand: location.state.brand } })
                              // }}
                              style={{ marginRight: "5px", fontSize: "14px" }}
                            >
                            View Reward
                          </p> : <p
                            onClick={() => {

                              if (e.type === "sPay") setSpay(true);
                            }}
                            style={{ marginRight: "5px", fontSize: "14px" }}
                          >
                            Redeem Now
                          </p>
                          : (
                            <>
                              <p style={{ marginRight: "5px", color: '#feeae0' }}>{e.code}</p>
                              <img
                                src={clipboard}
                                className="fit-contain"
                                style={{ width: "16px" }}
                                alt=""
                              />
                            </>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
            : null}
        </div>
      }
      {copyModal ?
        <div className="copied">
          <img src={successIcon} style={{ width: '30%' }} className="d-block m-auto mb-1" alt="" />
          <p className="align-center t-white font-weight-bold">Copied to clipboard</p>
        </div> : null}
      {tab === 'point' ?
        <div className="total-points-display">
          <div>
            <p className='align-left'>0 Items</p>
            <h1 className='bauhaus align-left'>PTS 0</h1>
          </div>
          <div className='d-flex' style={{ alignItems: 'start' }}>
            <Button style={{ borderRadius: "25px", width: '100%', fontWeight: 'bold', height: '45px', fontSize: '18px' }} className='mt-1 d-block px-3 landing-btn'>View Cart</Button>
          </div>
        </div> : null}
      <BottomBar />
    </div>
  )
}

export default PointShop