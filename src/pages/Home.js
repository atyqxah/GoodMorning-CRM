import { Slider, message, Modal, Button } from "antd";
import banner from "../assets/CNY Program & CRM Loyalty_OL-02 2.png";
import gmLogo from "../assets/icons/Layer_1(1).png";
import personIcon from "../assets/icons/kk.png";
import coin from "../assets/icons/Group 21(1).png";
import pointShopImg from "../assets/icons/Group 38249.png";
import referImg from "../assets/icons/Group 38248.png";
import badgesImg from "../assets/icons/Group 38247.png";
// import membersDayEnding from "../assets/MembersDay-Ending.svg";
// import membersDayStarting from "../assets/MembersDay-Starting.svg";
import happyHourIcon from "../assets/happy-hour-icon-cover.svg";
// import huatLong from "../assets/Latest Huat Long Long_OL-01 1.png";
import cart from "../assets/icons/Vector.png";
import loyaltyImg from "../assets/Layer_1(4).png";
import BottomBar from "../components/BottomBar";
import { useEffect, useState } from "react";
import ConstructionModal from "../components/ConstructionModal";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { saveUser } from "../redux/slices/userSlice";
import { objectToURLSearchParamsString } from "../utils/axiosHelper";
// import { startOfMonth } from "date-fns";
import cardGold from "../assets/icons/Layer_1(7).png";
import cardClassic from "../assets/icons/Layer_1(5).png";
import tngLogo from "../assets/MicrosoftTeams-image (8) 1(1).png";
import prizeHolder from "../assets/prizeholder.png";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import MembersDayModal from "../components/MembersDayModal";
import { useMembersDayCountdown } from "../utils/hooks/useMembersDayCountdown";
import getOrdinalSuffix from "../utils/ordinalSuffix";
import { convertLinksInText } from "../utils/convertLinksInText";
import outOfStock from '../assets/outOfStock.png';

const Home = () => {
  const localtoken = localStorage.getItem("user-token");
  const { t } = useTranslation();
  const { user } = useSelector(state => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [construction, setConstruction] = useState(false);
  // const [allApproved, setAllApproved] = useState([]);
  // const [receipts, setReceipts] = useState([]);
  const [shopItems, setShopItems] = useState([]);
  // const currDate = new Date();
  // const currMonth = currDate.getMonth();
  // const allMonths = [
  //   t("January"),
  //   t("February"),
  //   t("March"),
  //   t("April"),
  //   t("May"),
  //   t("June"),
  //   t("July"),
  //   t("August"),
  //   t("September"),
  //   t("October"),
  //   t("November"),
  //   t("December")
  // ];
  // const getCurrMonth = allMonths[currMonth];
  // const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [userCart, setUserCart] = useState([]);
  const [gmgPartnerPopup, setGmgPartnerPopup] = useState(false);
  const [membersDayModalOpen, setMembersDayModalOpen] = useState(false);
  
  const {realTimeCountdown, isMembersDay,  diffDays, upcomingHappyHour, diffHours, diffMinutes, diffSeconds} = useMembersDayCountdown()
  useEffect(() => {
    setMembersDayModalOpen(isMembersDay)
  }, [isMembersDay])

  const stripHtmlTags = (html) => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};
    
  // const handleChange = value => {
  //   const monthApproved =
  //     allApproved &&
  //     allApproved.length &&
  //     allApproved.filter(e => {
  //       const date = new Date(e.approvedAt);
  //       // console.log(date.getMonth());
  //       return date.getMonth() === value;
  //     });
  //   setReceipts(monthApproved);
  // };

  useEffect(() => {
    if (!localtoken) navigate("/landing");
  }, []);

  useEffect(() => {
    if (localtoken) {
      const check = async () => {
        try {
          const res = await axiosClient.get("/users/details");

          if (res) {
            dispatch(saveUser(res.data.data.personalInfo));

            // console.log(res.data)
          }
        } catch (error) {
          message.error(error.message);
        }
      };
      check();
    }
  }, []);

  useEffect(() => {
    if (localtoken) {
      const getShopItemsWithQueries = () => {
        const query = {
          // DEFAULT:
          rewardTypes: ["VOUCHER", "PRODUCT"] //only show purchase able rewards
        };
        // console.log(query)

        const stringQuery = objectToURLSearchParamsString(query);

        axiosClient
          .get("/shop-items?" + stringQuery)
          .then(res => res.data)
          .then(({ data }) => {
            if (data) {
              // console.log(data)
              if (data?.shopItems) {
                setShopItems(data?.shopItems);
              }
              // if (data?.categories) { setCategories(data?.categories) };
            }
          })
          .catch(err => {
            console.error("getShopItemsWithQueries: ", err);
          });
      };

      getShopItemsWithQueries();
    }
  }, []);

  // useEffect(() => {
  //   if (localtoken) {
  //     const fetchUserUploadReceiptCampaignEntries = async _campaignId => {
  //       const query = {
  //         campaignId: _campaignId,
  //         isActive: true, // isActive:false are previous rejected resubmissions
  //         createdAt: startOfMonth(new Date())
  //       };

  //       const stringQuery = objectToURLSearchParamsString(query);

  //       const res = await axiosClient.get("/campaign-entries?" + stringQuery);
  //       const approvedReceipts = res.data.data.filter(
  //         entry => entry.type === "RECEIPT" && entry.receipts[0].status === "APPROVED" && entry.status === "COMPLETED"
  //       );

  //       // setAllApproved(approvedReceipts);

  //       // if (Array.isArray(res.data.data)) {
  //       //   let approvedReceiptData = res.data.data.filter(e => e.receipts[0].status === "APPROVED");
  //       //   setAllApproved(approvedReceiptData);
  //       //   const defaultApproved = res.data.data.filter(e => {
  //       //     const date = new Date(e.approvedAt);
  //       //     return date.getMonth() === currMonth && e.receipts[0].status === "APPROVED";
  //       //   });
  //       //   setReceipts(defaultApproved);
  //       // } else {
  //       //   console.error("fetchUserUploadReceiptCampaignEntries: Invalid response data");
  //       // }
  //     };
  //     fetchUserUploadReceiptCampaignEntries(process.env.REACT_APP_CAMPAIGN_ID);
  //   }
  // }, []);

  useEffect(() => {
    if (localtoken) {
      const fetchuserCartSummary = () => {
        axiosClient
          .get("/carts/summary")
          .then(result => {
            if (result?.data?.data) {
              Array.isArray(result.data.data.cartItems) && setUserCart(result.data.data.cartItems);
            } else {
              console.error("result: ", result);
            }
          })
          .catch(err => {
            console.error("fetchuserCartSummary: ", err);
            message.error(err?.message || "Error occur on fetching carts");
          });
      };
      fetchuserCartSummary();
    }
  }, []);

  // for tier bonus (same as welcome points)
  useEffect(() => {
    try {
      const checkTierBonus = async () => {
        // check if user got tier
        if (user && user.tier && user.tier.tierUpgradeBonusCampaignId) {
          // got tier and tier upgrade bonus campaign id

          // get campaign by id
          const campaignRes = await axiosClient.get(`/campaigns/${user.tier.tierUpgradeBonusCampaignId}`);

          if (campaignRes.data) {
            // got campaign
            const campaignId = campaignRes.data.id;

            // check if valid for bonus
            const campaignValidRes = await axiosClient.get(`/campaigns/${campaignId}/validity`);

            if (campaignValidRes.data) {
              const isValid = campaignValidRes.data.data.isValid;

              if (isValid) {
                // is valid for bonus
                // create campaign entry
                const type = campaignRes.data.type;
                const rewardId = campaignRes.data.rewardId;
                const selectedRewardIds = [rewardId];

                const createEntryBody = {
                  campaignId,
                  type,
                  selectedRewardIds
                };

                await axiosClient.post("/campaigns/entries", createEntryBody, { headers: { "accept-version": "~2" } });

                const res = await axiosClient.get("/users/details");
                dispatch(saveUser(res.data.data.personalInfo));
              }
            }
          }
        }

        return;
      };

      checkTierBonus();
    } catch (error) {
      console.error(error);
      return;
    }
  }, [user]);


  // //! For gmg partner (previous)
  // useEffect(() => {
  //   try {
  //     const checkGmgWelcomeBonus = async () => {
  //       if (user && user.registeredByRetailerId) {
  //         // get campaign id by retailer id
  //         const campaignRes = await axiosClient.get(
  //           `/campaigns?retailerId=${user.registeredByRetailerId}&type=RECEIPT`
  //         );


  //         if (campaignRes.data && campaignRes.data[0]) {
  //           const campaign = campaignRes.data[0];
  //           const campaignId = campaign.id;

  //           const campaignValidRes = await axiosClient.get(`/campaigns/${campaignId}/validity`);

  //           if (campaignValidRes.data) {
  //             const isValid = campaignValidRes.data.data.isValid;

  //             if (isValid) {
  //               const dateKey = "localDate";
  //               const localDate = localStorage.getItem(dateKey);
  //               if (!localDate) {
  //                 localStorage.setItem(dateKey, new Date().toString());
  //                 setGmgPartnerPopup(true);
  //               } else {
  //                 const previousDate = new Date(localDate);
  //                 const currentDate = new Date(17);
  //                 const checkHrDiff = (date1, date2) => {
  //                   const startDate = new Date(date1);
  //                   const endDate = new Date(date2);
  //                   const ms = 1000;
  //                   const s = 60;
  //                   const m = 60;
  //                   // const h = 24;

  //                   const timeDiff = endDate - startDate;
  //                   // const dayDiff = timeDiff / (ms * s * m * h);
  //                   const hrDiff = timeDiff / (ms * s * m);
  //                   return hrDiff;
  //                 };

  //                 const hourDifference = checkHrDiff(previousDate, currentDate);
  //                 if (hourDifference >= 12) {
  //                   localStorage.setItem(dateKey, new Date().toString());
  //                   setGmgPartnerPopup(true);
  //                 }
  //               }
  //             }

  //             // if (isValid && allApproved.length) {
  //             //   // is valid for bonus and got approved receipt
  //             //   // create campaign entry
  //             //   const type = campaign.type;
  //             //   const rewardId = campaign.rewardId;
  //             //   const selectedRewardIds = [rewardId];

  //             //   const createEntryBody = {
  //             //     campaignId,
  //             //     type,
  //             //     selectedRewardIds
  //             //   };

  //             //   await axiosClient.post("/campaigns/entries", createEntryBody, { headers: { "accept-version": "~2" } });

  //             //   const res = await axiosClient.get("/users/details");
  //             //   dispatch(saveUser(res.data.data.personalInfo));
  //             // }
  //           }
  //         }
  //       }
  //       return;
  //     };

  //     checkGmgWelcomeBonus();
  //   } catch (error) {
  //     console.error(error);
  //     return;
  //   }
  // }, [user]);

  //! For gmg partner (current)
  useEffect(() => {
    if(!user) return
           
    const gmgWelcomeBonus = async () => {

      //TODO Check user campaign entry (completed + pending > 0 no popup)
      const userCreatedAt = user.createdAt

      //*Can try use Promise.all
      const genericCampaign = await axiosClient.get(`${process.env.REACT_APP_API_DOMAIN_URL}/campaigns/${process.env.REACT_APP_GM_GENERIC_FS_CAMPAIGN_ID}`).then(res => res.data)
      const partnerCampaign = await axiosClient.get(`${process.env.REACT_APP_API_DOMAIN_URL}/campaigns/${process.env.REACT_APP_GM_PARTNER_FS_CAMPAIGN_ID}`).then(res => res.data)
      const userCampaignGenericSummary = await axiosClient.get(`${process.env.REACT_APP_API_DOMAIN_URL}/user/campaignsummary?campaignIds=${process.env.REACT_APP_GM_GENERIC_FS_CAMPAIGN_ID}`).then(res => res.data)
      const userCampaignPartnerSummary = await axiosClient.get(`${process.env.REACT_APP_API_DOMAIN_URL}/user/campaignsummary?campaignIds=${process.env.REACT_APP_GM_PARTNER_FS_CAMPAIGN_ID}`).then(res => res.data)
      const campaignSummary = await axiosClient.get(`${process.env.REACT_APP_API_DOMAIN_URL}/user/campaignsummary?campaignIds=${process.env.REACT_APP_CAMPAIGN_ID}`).then(res => res.data)

      if(!genericCampaign || !partnerCampaign || !userCampaignGenericSummary || !userCampaignPartnerSummary || !campaignSummary) return

      const {startAt: gCStartAt, endAt: gCEndAt} = genericCampaign
      // const {startAt: pCStartAt, endAt: pCEndAt} = partnerCampaign
      const {completedCount: completedGenericCount} = userCampaignGenericSummary.data.summary
      const {completedCount: completedPartnerCount} = userCampaignPartnerSummary.data.summary
      const {completedCount: completedCampaignCount, pendingCount: pendingCampaignCount} = campaignSummary.data.summary
  
      //* Only general campaign has pending count.
      if((completedCampaignCount + pendingCampaignCount) > 0) return

      //* Check if user already have at least one completed campaign
      if(completedGenericCount > 0 || completedPartnerCount > 0) return

      
      //* Check if user is registered during time period
      if((new Date(userCreatedAt).getTime() > new Date(gCStartAt).getTime() && new Date(userCreatedAt).getTime() < new Date(gCEndAt).getTime())) return setGmgPartnerPopup(true); 
      
      //* Check if user is registered by retailer
      if(user.registeredByRetailerId) return setGmgPartnerPopup(true);
    }
     
    gmgWelcomeBonus()
  }, [user])

  // const handleAddToCart = id => {
  //   // Prevent multiple clicks while the action is processing
  //   if (isAddingToCart) {
  //     return;
  //   }

  //   const params = {
  //     shopItemId: id,
  //     qty: 1
  //   };

  //   axiosClient
  //     .post("/carts", params)
  //     .then(res => {
  //       navigate("/cart");
  //     })
  //     .catch(err => {
  //       console.error("handleAddToCart: ", err);
  //       message.error(err?.message || "Error occur on add to cart.");
  //     })
  //     .finally(() => setIsAddingToCart(false));
  // };

  return (
    <div id="home-page" style={{ overflowY: "scroll" }}>
      <MembersDayModal open={membersDayModalOpen} onClose={() => setMembersDayModalOpen(false)} />
      <div className="d-flex justify-content-between px-2" style={{ height: "6vh", alignItems: "center" }}>
        <img className="fit-contain" src={loyaltyImg} alt="" />
        <div className="pos-rel">
          <img src={cart} style={{ width: "24px" }} onClick={() => navigate("/cart")} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <img src={banner} className="full-width fit-contain" alt="" />
      <div className="pos-rel home-content">
        <div className="px-3">
          <div className="details-card px-1 py-2">
            <div className="d-flex">
              <div>
                <img
                  src={user?.tier?.name === "Classic" ? cardClassic : user?.tier?.name === "Silver" ? gmLogo : cardGold}
                  className="fit-contain"
                  alt=""
                />
              </div>
              <div className="ml-2 full-width">
                <h3 style={{ fontSize: "24px" }} className="bauhaus align-left">
                  {user?.name}
                </h3>
                <Slider
                  tooltip={{ open: false }}
                  value={
                    user?.tier?.name === "Classic"
                      ? (user?.totalUnitsEarnedLastCycle / 501) * 100
                      : user?.tier?.name === "Silver"
                      ? (user?.totalUnitsEarnedLastCycle / 1201) * 100
                      : 100
                  }
                  disabled={true}
                />
                <p
                  style={{ marginTop: "-5px", fontWeight: "600", fontSize: "10px" }}
                  className="t-lgrey xs-t align-right montserrat"
                >
                  {user?.totalUnitsEarnedLastCycle >= 1201
                    ? ""
                    : user?.tier?.name === "Classic"
                    ? 501 - user?.totalUnitsEarnedLastCycle
                    : 1201 - user?.totalUnitsEarnedLastCycle}{" "}
                  {user?.totalUnitsEarnedLastCycle >= 1201
                    ? "GOLD"
                    : `${
                        user?.tier?.name === "Classic"
                          ? t("toSilver")
                          : `${user?.tier?.name === "Silver" ? t("toGold") : ""}`
                      }`}
                </p>
              </div>
            </div>
            <div className="d-flex mt-1">
              <img src={personIcon} className="fit-contain" style={{ width: "12px", alignSelf: "center" }} alt="" />
              <span className="bauhaus ml-2" style={{ fontSize: "20px", alignSelf: "center" }}>
                {user?.referralCode}
              </span>
              <div className="line"></div>
              <img
                src={coin}
                className="fit-contain"
                style={{ alignSelf: "center", width: "32px", marginLeft: "auto" }}
                alt=""
              />
              <h1 className="ml-1 bauhaus" style={{ fontSize: "40px", alignSelf: "center" }}>
                {user?.totalUnitsBalance}
              </h1>
            </div>
          </div>
        </div>
        <div className="d-flex px-3 justify-content-between">
          <div onClick={() => navigate("/pointShop", { state: "point" })} className="features-container px-1 py-1">
            <img src={pointShopImg} alt="point-shop" />
          </div>
          <div onClick={() => navigate("/referral")} className="features-container px-1 py-1">
            <img src={referImg} alt="refer" />
          </div>
          <div onClick={() => setConstruction(true)} className="features-container px-1 py-1">
            <img src={badgesImg} alt="badges" />
          </div>
          {/* <div className="features-container">
            <img src={huatLong} style={{ width: "100%" }} alt="huatlong" />
          </div> */}
        </div>
        <div style={{ marginTop: "5px" }} className="px-3 d-flex small-t align-center justify-content-between">
          <p className="montserrat" style={{ fontSize: "12px" }}>
            {t("PointShop")}
          </p>
          <p className="montserrat" style={{ fontSize: "12px" }}>
            {t("ReferEarn")}
          </p>
          <p className="montserrat" style={{ fontSize: "12px" }}>
            {t("Badges")}
          </p>
          {/* <div style={{ marginRight: "5px" }}>
            <p className="montserrat" style={{ fontSize: "12px" }}>
              Huat Long
            </p>
            <p className="montserrat" style={{ fontSize: "12px" }}>
              Long
            </p>
          </div> */}
        </div>
        {upcomingHappyHour.length > 0 && (
          <div className="px-2 mt-1" style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            <div  style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <h2 style={{ fontSize: "20px", fontWeight: "600" }} className="mt-1 montserrat">{t('Member\'s Day')}</h2>
                {realTimeCountdown <= 24 * 60 * 60 * 1000 ? 
              <div style={{display: 'flex', alignItems: 'center'}}>
                <p style={{fontSize: '12px'}}>{isMembersDay ? t("Ends in:") : t("Starts in")}</p> 
                <div style={{color:'white', display: 'flex', marginLeft: '5px', gap: '1px'}}>
                  <div className="countdown-container">{diffHours}</div>
                  <span style={{color: 'black'}}>:</span>
                  <div className="countdown-container">{diffMinutes}</div>
                  <span style={{color: 'black'}}>:</span>
                  <div className="countdown-container">{diffSeconds}</div>
                </div>
              </div>
                : 
                (<div style={{display: 'flex', alignItems: 'center'}}>
                    <p style={{fontSize: '12px'}}>{isMembersDay ? t("Ends in:") : t("Starts in")}</p>
                    <div className="countdown-container" style={{margin: "0 5px 0 5px"}}>{(String(diffDays) !== 'NaN' ? String(diffDays) : 0)}</div>
                    <p style={{fontSize: '12px'}}>{t("Days")}</p>
              </div>)}
            </div>
            <div>
              <div style={{backgroundImage: "linear-gradient(#FF8F01,#FF5100)", color: 'white', borderRadius: '10px', }}>
                <h2 className="members-day-banner-title">
                  2x Points on {upcomingHappyHour.map(date => getOrdinalSuffix(date)).join(', ')} Every Month!
                </h2>
                <div className="members-day-content-container" style={{display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '0 10px'}}>
                  <img alt="happy-hour-icon" className="members-day-banner-image" src={happyHourIcon} />
                  <div style={{ marginBottom: '8px',width:'100%',display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', justifySelf: 'end'}}>
                    <p className="members-day-banner-description"><span style={{fontWeight: 'bold'}}>Double your points</span> when you submit a receipt for any GoodMorning product <span style={{fontWeight: 'bold'}}>purchased on the {upcomingHappyHour.map(date => getOrdinalSuffix(date)).join(', ')}!</span></p>
                    {isMembersDay ?
                    <button className="members-day-banner-button" onClick={() => navigate('/upload')}>Upload Receipt</button>
                    : <button className="members-day-banner-button" onClick={() => navigate('/members-day/guide')}>Learn More</button>
                  }
                  </div>
                </div>
              </div>
              {/* {isMembersDay ? 
              <img onClick={() => setMembersDayModalOpen(true)} src={membersDayEnding} style={{ width: "100%", height: "100%" }} alt="" />
              : <img onClick={() => navigate('/members-day/guide')} src={membersDayStarting} style={{ width: "100%", height: "100%" }} alt="" />
              } */}
            </div>
          </div>
        )}

      <hr style={{margin: "10px 0 10px 0", opacity: "0.5"}} />
      <div className="d-flex px-2" style={{alignContent: 'end', alignItems: 'end'}}>
          <h2 style={{ fontSize: "20px", fontWeight: "600" }} className=" montserrat">
            {t("Popular Rewards")}
          </h2>
          <span
            onClick={() => navigate("/pointShop")}
            className="cursor-pointer t-lgrey xs-t montserrat"
            style={{ marginLeft: "auto", fontSize: "10px" }}
          >
            {t("View All")}
          </span>
      </div>
        <div className="x-scrolling d-flex px-2 mt-1" style={{ paddingBottom: "100px" }}>
          {shopItems && shopItems.length
            ? shopItems.map((e, i) => {
              const isOutOfStock = e.totalStock <= 0;
                return (
                  <div key={i} className="mr-1 mt-1">
                    <div className="reward">
                      <div className="img-container pos-rel">
                        {isOutOfStock &&
                        <img
                        style={{
                          position: "absolute",
                          objectFit: "contain",
                          borderRadius: "10px",
                          width: "100%"
                        }}
                        src={outOfStock}
                        alt=""
                        />
                      }
                        <img
                          style={{
                            objectFit: "contain",
                            borderRadius: "10px",
                            width: "80%"
                          }}
                          src={e.reward.imageUrl}
                          alt=""
                        />
                      </div>
                      <p className="align-left font-weight-bold small-t montserrat " style={{ fontSize: "12px" }}>
                        {e.name}
                      </p>
                      {
                        e.descriptionTnc && (() => {
                          const text = stripHtmlTags(convertLinksInText(e.descriptionTnc));
                          const truncated = text.length > 60 ? text.substring(0, 60) + '...' : text;
                          return (
                            <p
                              className="align-left font-weight-boldish t-grey mb-1"
                              style={{ 
                                marginTop: "5px", 
                                fontSize: "10px", 
                                textOverflow: 'ellipsis', 
                                whiteSpace: 'nowrap', 
                                overflow: 'hidden'
                              }}
                            >
                              {truncated}
                            </p>
                          );
                        })()
                      }
                      <div className="d-flex justify-content-between">
                        <span className="align-left xs-t montserrat" style={{ fontSize: "10px" }}>
                          {e.priceValue} {t("pts")}
                        </span>
                        <div
                          className="plus-btn"
                          style={{background: isOutOfStock ? '#C4C4C4' : '', cursor: isOutOfStock ? 'not-allowed' : 'pointer'}}
                          onClick={() => { !isOutOfStock &&  navigate("/reward/info", { state: e })}}
                        >
                          <span className="big-t" style={{ marginBottom: "4px" }} >
                            +
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            : null}
          <br />
        </div>
      </div>
      <ConstructionModal setConstruction={setConstruction} construction={construction} />
      <BottomBar page={"home"} />

      <Modal
        open={gmgPartnerPopup}
        onCancel={() => setGmgPartnerPopup(false)}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        closeIcon={null}
        centered
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", height: "250px" }}>
            <img src={prizeHolder} alt="holder" style={{ position: "absolute", left: 0, top: 0, width: "100%" }} />
            <img
              src={tngLogo}
              alt="tng"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "35%"
              }}
            />
          </div>
          <h3 className="m-0 p-0" style={{ fontSize: "24px", fontWeight: 700 }}>
            Welcome Reward
          </h3>

          <p className="m-0 p-0 mt-1" style={{ fontSize: "14px" }}>
            Welcome to GoodMorning Loyalty!
            <br />
            Complete your first submission to redeem
          </p>

          <h2 className="m-0 p-0 mt-1" style={{ fontSize: "32px", fontWeight: "bolder" }}>
            RM5 TnG PIN!
          </h2>

          <Button
            type="button"
            className="landing-btn"
            style={{ fontSize: "20px" }}
            onClick={() => {
              setGmgPartnerPopup(false);
              navigate("/upload", { state: "reward" });
            }}
          >
            Claim!
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Home;
