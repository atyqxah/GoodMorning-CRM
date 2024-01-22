import { Slider, Select, message } from 'antd';
import banner from '../assets/CNY Program & CRM Loyalty_OL-02 2.png';
import gmLogo from '../assets/icons/Layer_1(1).png';
import personIcon from '../assets/icons/kk.png';
import coin from '../assets/icons/Group 21(1).png';
import pointShopImg from '../assets/icons/Group 38249.png';
import referImg from '../assets/icons/Group 38248.png';
import badgesImg from '../assets/icons/Group 38247.png';
import huatLong from '../assets/Frame 38253.png';
import cart from '../assets/icons/Frame 2608361.png'
import loyaltyImg from '../assets/Layer_1(4).png'
import BottomBar from '../components/BottomBar';
import { useEffect, useState } from 'react';
import ConstructionModal from '../components/ConstructionModal';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../utils/axiosClient';
import { useDispatch, useSelector } from 'react-redux';
import { saveUser } from '../redux/slices/userSlice';
import { objectToURLSearchParamsString } from '../utils/axiosHelper';

const Home = () => {
  const { user } = useSelector((state) => state.user)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [construction, setConstruction] = useState(false);
  const [shopItems, setShopItems] = useState([])

  const handleChange = (value) => {

  }

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get('/users/details');

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo))
          console.log(res.data)
        }

      } catch (error) {
        console.log(error)
        message.error(error.response.data.error);
      }
    };
    check()
  }, [])

  const getShopItemsWithQueries = () => {
    const query = {
      // DEFAULT:
      rewardTypes: ['VOUCHER', 'PRODUCT'], //only show purchase able rewards

      // CUSTOM FILTER:
      // ...(_selectedCategory &&
      //   _selectedCategory !== 'All' && {
      //   category: _selectedCategory,
      // }),
    };
    console.log(query)

    const stringQuery = objectToURLSearchParamsString(query);

    axiosClient
      .get('/shop-items?' + stringQuery)
      .then((res) => res.data)
      .then(({ data }) => {
        if (data) {
          console.log(data)
          if (data?.shopItems) {
            let slicedItems = data?.shopItems.slice(3)
            setShopItems(data?.shopItems)
          };
          // if (data?.categories) { setCategories(data?.categories) };
        }
      })
      .catch((err) => {
        console.error('getShopItemsWithQueries: ', err);
      });
  };

  useEffect(() => {
    getShopItemsWithQueries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // useEffect(() => {
  //   const checkPointHistory = async () => {
  //     try {
  //       const res = await axiosClient.get('/campaigns/point-history');
  //       console.log(res.data)
  //       dispatch(savePoints(res.data.data))
  //     } catch (e) {

  //     }
  //   };
  //   checkPointHistory();
  // }, []);

  return (
    <div id='home-page' style={{ overflowY: 'scroll' }} >
      <div className='d-flex justify-content-between px-2' style={{ height: "6vh", alignItems: 'center' }}>
        <img className='fit-contain' src={loyaltyImg} alt="" />
        <img className='fit-contain' src={cart} alt="" />
      </div>
      <img src={banner} className='full-width fit-contain' alt="" />
      <div className="pos-rel home-content">
        <div className="px-3">
          <div className="details-card px-1 py-2">
            <div className="d-flex">
              <div>
                <img src={gmLogo} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">{user?.name}</h3>
                <Slider tooltip={{ open: false }}
                  value={
                    user?.tier?.name === 'Classic'
                      ? (user?.totalUnitsBalance / 0) * 100
                      : user?.tier?.name === 'Silver'
                        ? (user?.totalUnitsBalance / 501) * 100
                        : user?.tier?.name === 'Gold'
                          ? (user?.totalUnitsBalance / 1201) * 100
                          : 0 / 100
                  }
                  disabled={true} />
                <p style={{ marginTop: '-5px', fontWeight: "600" }} className="t-lgrey xs-t align-right">250 more to SILVER</p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <img src={personIcon} className='fit-contain' style={{ width: '12px' }} alt="" />
              <span className='bauhaus ml-2' style={{ fontSize: '20px', alignSelf: 'center' }}>{user?.referralCode}</span>
              <div className="line"></div>
              <img src={coin} className='fit-contain' style={{ alignSelf: 'end', width: '32px', marginLeft: 'auto' }} alt="" />
              <h1 className='ml-1 bauhaus'>{user?.totalUnitsBalance}</h1>
            </div>
          </div>
        </div>
        <div className="d-flex px-3 justify-content-between">
          <div onClick={() => navigate('/pointShop', { state: 'point' })} className="features-container px-1 py-1"><img src={pointShopImg} alt="" /></div>
          <div onClick={() => setConstruction(true)} className="features-container px-1 py-1"><img src={referImg} alt="" /></div>
          <div onClick={() => setConstruction(true)} className="features-container px-1 py-1"><img src={badgesImg} alt="" /></div>
          <div onClick={() => navigate('/huatlonglong')} className="features-container"><img src={huatLong} style={{ width: '100%' }} alt="" /></div>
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
          <div className="pb-1 d-flex mt-1 xs-t" style={{ alignItems: 'center', justifyContent: 'center' }}>
            <span className="small-t no-wrap">Get 2X Points for First 3 Purchases of the Month</span>
            {/* <span className='small-t no-wrap'>Redeem RM5 </span>
            <img className='fit-contain align-center' src={tngLogoMini} alt="" />
            <span className='no-wrap small-t'>eWallet Credit for every Purchase*</span> */}
          </div>
          <div className="d-flex">
            <div className="approved-progress"></div>
            <div className="approved-progress"></div>
            <div className="approved-progress"></div>
            {/* <h1 className='t-orange'{receipts}></h1> */}
          </div>
          {/* <div className="d-flex justify-content-between">
            <div className="status-container"><img style={{ width: '16px' }} src={checkIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Approved</span></div>
            <div className="status-container"><img style={{ width: '16px' }} src={processIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Pending</span></div>
            <div className="status-container"><img style={{ width: '16px' }} src={plusIcon} alt="" /><span className='ml-1' style={{ fontWeight: '600' }}>Upload New</span></div>
          </div>
          <p className='xs-t t-lgrey'>*Upon spending RM50 in single receipt</p>
          <p className='xs-t t-lgrey'>*Maximum three (3) redemptions per month</p>
          <p className='xs-t t-lgrey t-underline mb-1'>*Terms & Conditions apply</p> */}
        </div>
        <div className="d-flex px-2">
          <h2 style={{ fontSize: '20px', fontWeight: '600' }} className='mt-1'>Popular Rewards</h2>
          <span onClick={() => navigate('/pointShop')} className="cursor-pointer t-lgrey xs-t mt-2" style={{ marginLeft: 'auto' }}>View All</span>
        </div>
        <div className="x-scrolling d-flex px-2 mt-2" style={{ paddingBottom: '100px' }}>
          {shopItems && shopItems.length
            ? shopItems.map((e, i) => {
              return (
                <div key={i} className="mr-1 mt-1">
                  <div className="reward">
                    <div className="img-container">
                      <img
                        style={{
                          objectFit: "contain",
                          borderRadius: "10px",
                          width: "80%",
                        }}
                        src={e.reward.imageUrl}
                        alt=""
                      />
                    </div>
                    <p className="align-left font-weight-bold small-t">{e.name}</p>
                    <p className="align-left font-weight-boldish t-grey mb-1" style={{ marginTop: '5px', fontSize: '10px' }}>
                      {e.reward.description}
                    </p>
                    <div className="d-flex justify-content-between">
                      <span className='align-left xs-t'>{e.reward.rewardValue} pts</span>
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