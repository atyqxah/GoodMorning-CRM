import { Slider, Select, message } from 'antd';
import banner from '../assets/CNY Program & CRM Loyalty_OL-02 2.png';
import gmLogo from '../assets/icons/Layer_1(1).png';
import personIcon from '../assets/icons/kk.png';
import coin from '../assets/icons/Group 21(1).png';
import pointShopImg from '../assets/icons/Group 38249.png';
import referImg from '../assets/icons/Group 38248.png';
import badgesImg from '../assets/icons/Group 38247.png';
import huatLong from '../assets/Latest Huat Long Long_OL-01 1.png';
import cart from '../assets/icons/Vector.png'
import loyaltyImg from '../assets/Layer_1(4).png'
import BottomBar from '../components/BottomBar';
import { useEffect, useState } from 'react';
import ConstructionModal from '../components/ConstructionModal';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../utils/axiosClient';
import { useDispatch, useSelector } from 'react-redux';
import { saveUser } from '../redux/slices/userSlice';
import { objectToURLSearchParamsString } from '../utils/axiosHelper';
import { startOfMonth } from 'date-fns';
import cardGold from '../assets/icons/Layer_1(7).png';
import cardClassic from '../assets/icons/Layer_1(5).png';
import helpline from '../assets/icons/Group 38240.png';


const Home = () => {
  const localtoken = localStorage.getItem('user-token')
  const { user } = useSelector((state) => state.user)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [construction, setConstruction] = useState(false);
  const [allApproved, setAllApproved] = useState([])
  const [receipts, setReceipts] = useState([]);
  const [shopItems, setShopItems] = useState([]);
  const currDate = new Date();
  const currMonth = currDate.getMonth();
  const allMonths = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const getCurrMonth = allMonths[currMonth];
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [userCart, setUserCart] = useState([])


  const handleChange = (value) => {
    const monthApproved = allApproved && allApproved.length && allApproved.filter((e) => {
      const date = new Date(e.approvedAt);
      // console.log(date.getMonth());
      return date.getMonth() === value
    });
    console.log(allApproved)
    setReceipts(monthApproved)
  }

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get('/users/details');

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo))
          // console.log(res.data)
        }

      } catch (error) {
        message.error(error.message);
      }
    };
    check()
  }, [])

  useEffect(() => {
    const getShopItemsWithQueries = () => {
      const query = {
        // DEFAULT:
        rewardTypes: ['VOUCHER', 'PRODUCT'], //only show purchase able rewards
      };
      // console.log(query)

      const stringQuery = objectToURLSearchParamsString(query);

      axiosClient
        .get('/shop-items?' + stringQuery)
        .then((res) => res.data)
        .then(({ data }) => {
          if (data) {
            // console.log(data)
            if (data?.shopItems) {
              setShopItems(data?.shopItems)
            };
            // if (data?.categories) { setCategories(data?.categories) };
          }
        })
        .catch((err) => {
          console.error('getShopItemsWithQueries: ', err);
        });
    };

    getShopItemsWithQueries();
  }, []);

  useEffect(() => {
    const fetchUserUploadReceiptCampaignEntries = async (_campaignId) => {
      const query = {
        campaignId: _campaignId,
        isActive: true, // isActive:false are previous rejected resubmissions
        createdAt: startOfMonth(new Date()),
      };

      const stringQuery = objectToURLSearchParamsString(query);

      const res = await axiosClient.get('/campaign-entries?' + stringQuery);

      if (Array.isArray(res.data.data)) {
        let approvedReceiptData = res.data.data.filter((e) => e.receipts[0].status === 'APPROVED');
        setAllApproved(approvedReceiptData);
        const defaultApproved = res.data.data.filter((e) => {
          const date = new Date(e.approvedAt);
          return date.getMonth() === currMonth && e.receipts[0].status === 'APPROVED'
        })
        setReceipts(defaultApproved)
      } else {
        console.error(
          'fetchUserUploadReceiptCampaignEntries: Invalid response data'
        );
      }
    };
    fetchUserUploadReceiptCampaignEntries('d79ffd4f-cde4-427d-b454-9a8426c2eab9')
  }, [])

  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get('/carts/summary')
        .then((result) => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) &&
              setUserCart(result.data.data.cartItems)
          } else {
            console.error('result: ', result);
          }
        })
        .catch((err) => {
          console.error('fetchuserCartSummary: ', err);
          message.error(err?.message || 'Error occur on fetching carts');
        });
    };
    fetchuserCartSummary()
  }, [])

  const handleAddToCart = (id) => {
    // Prevent multiple clicks while the action is processing
    if (isAddingToCart) {
      return;
    }

    const params = {
      shopItemId: id,
      qty: 1,
    };

    axiosClient
      .post('/carts', params)
      .then((res) => {
        navigate('/cart');
      })
      .catch((err) => {
        console.error('handleAddToCart: ', err);
        message.error(err?.message || 'Error occur on add to cart.');
      }).finally(() => setIsAddingToCart(false))
  };

  return (
    <div id='home-page' style={{ overflowY: 'scroll' }} >
      <div className='d-flex justify-content-between px-2' style={{ height: "6vh", alignItems: 'center' }}>
        <img className='fit-contain' src={loyaltyImg} alt="" />
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <div className="fixed-whatsapp" style={{ top: '35%' }}>
        <a href="https://wa.me/+60132687861" target="_blank">
          <img
            src={helpline}
            alt="whatsapp"
            style={{ objectFit: "contain", height: "4rem" }}
          />
        </a>
      </div>
      <img src={banner} className='full-width fit-contain' alt="" />
      <div className="pos-rel home-content">
        <div className="px-3">
          <div className="details-card px-1 py-2">
            <div className="d-flex">
              <div>
                <img src={user?.tier?.name === 'Classic' ? cardClassic : user?.tier?.name === 'Silver' ? gmLogo : cardGold} className='fit-contain' alt="" />
              </div>
              <div className='ml-2 full-width'>
                <h3 style={{ fontSize: '24px' }} className="bauhaus align-left">{user?.name}</h3>
                <Slider tooltip={{ open: false }}
                  value={
                    user?.tier?.name === 'Classic'
                      ? (user?.totalUnitsEarnedLastCycle / 501) * 100
                      : user?.tier?.name === 'Silver'
                        ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                        : 100
                  }
                  disabled={true} />
                <p style={{ marginTop: '-5px', fontWeight: "600" }} className="t-lgrey xs-t align-right">
                  {user?.totalUnitsEarnedLastCycle >= 1201 ? '' : user?.tier?.name === 'Classic' ? 501 - user?.totalUnitsEarnedLastCycle : 1201 - user?.totalUnitsEarnedLastCycle}
                  {user?.totalUnitsEarnedLastCycle >= 1201
                    ? 'GOLD'
                    : `${user?.tier?.name === 'Classic'
                      ? ' more to SILVER'
                      : `${user?.tier?.name === 'Silver' ? ' more to GOLD' : ''}`
                    }`}
                </p>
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
          <p >Refer & Earn</p>
          <p>Badges</p>
          <div style={{ marginRight: '5px' }}>
            <p>Huat Long</p>
            <p>Long</p>
          </div>
        </div>
        <div className='grey-box px-3'>
          <div className="mt-1 d-flex">
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>My Submissions</h2>
            <Select
              defaultValue={getCurrMonth}
              style={{
                marginLeft: 'auto',
                fontWeight: 600,
                width: 90,
              }}
              virtual={false}
              onChange={handleChange}
              options={[
                {
                  value: 0,
                  label: 'January',
                },
                {
                  value: 1,
                  label: 'February',
                },
                {
                  value: 2,
                  label: 'March',
                },
                {
                  value: 3,
                  label: 'April',
                },
                {
                  value: 4,
                  label: 'May',
                },
                {
                  value: 5,
                  label: 'June',
                },
                {
                  value: 6,
                  label: 'July',
                },
                {
                  value: 7,
                  label: 'August',
                },
                {
                  value: 8,
                  label: 'September',
                },
                {
                  value: 9,
                  label: 'October',
                },
                {
                  value: 10,
                  label: 'November',
                },
                {
                  value: 11,
                  label: 'December',
                },
              ]}
            />
          </div>
          <div className="pb-1 d-flex mt-1 xs-t" style={{ alignItems: 'center', justifyContent: 'left' }}>
            <span className="small-t no-wrap">Get 2X Points for First 3 Purchases of the Month</span>
          </div>
          <div className="pb-2 d-flex" style={{ alignItems: 'center' }}>
            <div className={`approved-bar ${receipts.length >= 1 ? 'highlight-bar' : ''}`}></div>
            <div className={`approved-bar ${receipts.length >= 2 ? 'highlight-bar' : ''}`}></div>
            <div className={`approved-bar ${receipts.length >= 3 ? 'highlight-bar' : ''}`}></div>
            <h4 className="ml-2 t-orange">{receipts.length ? receipts.length : 0}/3</h4>
          </div>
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
                      <div className="plus-btn" onClick={() => { navigate('/reward/info', { state: e }) }}><span className='big-t' style={{ marginBottom: '3px' }}>+</span></div>
                    </div>
                  </div>
                </div>
              )
            }) : null}
          <br />
        </div>
      </div>
      <ConstructionModal setConstruction={setConstruction} construction={construction} />
      <BottomBar page={'home'} />
    </div>
  )
}

export default Home;