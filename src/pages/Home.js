import { Slider, Select, message, Modal, Button } from "antd";
import banner from "../assets/CNY Program & CRM Loyalty_OL-02 2.png";
import gmLogo from "../assets/icons/Layer_1(1).png";
import personIcon from "../assets/icons/kk.png";
import coin from "../assets/icons/Group 21(1).png";
import pointShopImg from "../assets/icons/Group 38249.png";
import referImg from "../assets/icons/Group 38248.png";
import badgesImg from "../assets/icons/Group 38247.png";
import huatLong from "../assets/Latest Huat Long Long_OL-01 1.png";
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
import { startOfMonth } from "date-fns";
import cardGold from "../assets/icons/Layer_1(7).png";
import cardClassic from "../assets/icons/Layer_1(5).png";
import tngLogo from "../assets/MicrosoftTeams-image (8) 1(1).png";
import prizeHolder from "../assets/prizeholder.png";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const Home = () => {
  const localtoken = localStorage.getItem("user-token");
  const { t } = useTranslation();
  const { user } = useSelector(state => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [construction, setConstruction] = useState(false);
  const [allApproved, setAllApproved] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [shopItems, setShopItems] = useState([]);
  const currDate = new Date();
  const currMonth = currDate.getMonth();
  const allMonths = [
    t("January"),
    t("February"),
    t("March"),
    t("April"),
    t("May"),
    t("June"),
    t("July"),
    t("August"),
    t("September"),
    t("October"),
    t("November"),
    t("December")
  ];
  const getCurrMonth = allMonths[currMonth];
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [userCart, setUserCart] = useState([]);
  const [gmgPartnerPopup, setGmgPartnerPopup] = useState(false);

  const handleChange = value => {
    const monthApproved =
      allApproved &&
      allApproved.length &&
      allApproved.filter(e => {
        const date = new Date(e.approvedAt);
        // console.log(date.getMonth());
        return date.getMonth() === value;
      });
    setReceipts(monthApproved);
  };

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

  useEffect(() => {
    if (localtoken) {
      const fetchUserUploadReceiptCampaignEntries = async _campaignId => {
        const query = {
          campaignId: _campaignId,
          isActive: true, // isActive:false are previous rejected resubmissions
          createdAt: startOfMonth(new Date())
        };

        const stringQuery = objectToURLSearchParamsString(query);

        const res = await axiosClient.get("/campaign-entries?" + stringQuery);

        if (Array.isArray(res.data.data)) {
          let approvedReceiptData = res.data.data.filter(e => e.receipts[0].status === "APPROVED");
          setAllApproved(approvedReceiptData);
          const defaultApproved = res.data.data.filter(e => {
            const date = new Date(e.approvedAt);
            return date.getMonth() === currMonth && e.receipts[0].status === "APPROVED";
          });
          setReceipts(defaultApproved);
        } else {
          console.error("fetchUserUploadReceiptCampaignEntries: Invalid response data");
        }
      };
      fetchUserUploadReceiptCampaignEntries("d79ffd4f-cde4-427d-b454-9a8426c2eab9");
    }
  }, []);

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

  // for gmg partner
  useEffect(() => {
    try {
      const checkGmgWelcomeBonus = async () => {
        if (user && user.registeredByRetailerId) {
          // get campaign id by retailer id
          const campaignRes = await axiosClient.get(
            `/campaigns?retailerId=${user.registeredByRetailerId}&type=GENERAL`
          );

          if (campaignRes.data && campaignRes.data[0]) {
            const campaign = campaignRes.data[0];
            const campaignId = campaign.id;

            const campaignValidRes = await axiosClient.get(`/campaigns/${campaignId}/validity`);

            if (campaignValidRes.data) {
              const isValid = campaignValidRes.data.data.isValid;

              if (isValid) {
                // is valid for bonus
                // create campaign entry
                const type = campaign.type;
                const rewardId = campaign.rewardId;
                const selectedRewardIds = [rewardId];

                const createEntryBody = {
                  campaignId,
                  type,
                  selectedRewardIds
                };

                await axiosClient.post("/campaigns/entries", createEntryBody, { headers: { "accept-version": "~2" } });

                const res = await axiosClient.get("/users/details");
                dispatch(saveUser(res.data.data.personalInfo));
                setGmgPartnerPopup(true);
              }
            }
          }
        }
        return;
      };

      checkGmgWelcomeBonus();
    } catch (error) {
      console.error(error);
      return;
    }
  }, [user]);

  const handleAddToCart = id => {
    // Prevent multiple clicks while the action is processing
    if (isAddingToCart) {
      return;
    }

    const params = {
      shopItemId: id,
      qty: 1
    };

    axiosClient
      .post("/carts", params)
      .then(res => {
        navigate("/cart");
      })
      .catch(err => {
        console.error("handleAddToCart: ", err);
        message.error(err?.message || "Error occur on add to cart.");
      })
      .finally(() => setIsAddingToCart(false));
  };

  return (
    <div id="home-page" style={{ overflowY: "scroll" }}>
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
                <p style={{ marginTop: "-5px", fontWeight: "600" }} className="t-lgrey xs-t align-right">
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
              <img src={personIcon} className="fit-contain" style={{ width: "12px" }} alt="" />
              <span className="bauhaus ml-2" style={{ fontSize: "20px", alignSelf: "center" }}>
                {user?.referralCode}
              </span>
              <div className="line"></div>
              <img
                src={coin}
                className="fit-contain"
                style={{ alignSelf: "end", width: "32px", marginLeft: "auto" }}
                alt=""
              />
              <h1 className="ml-1 bauhaus">{user?.totalUnitsBalance}</h1>
            </div>
          </div>
        </div>
        <div className="d-flex px-3 justify-content-between">
          <div onClick={() => navigate("/pointShop", { state: "point" })} className="features-container px-1 py-1">
            <img src={pointShopImg} alt="" />
          </div>
          <div onClick={() => setConstruction(true)} className="features-container px-1 py-1">
            <img src={referImg} alt="" />
          </div>
          <div onClick={() => setConstruction(true)} className="features-container px-1 py-1">
            <img src={badgesImg} alt="" />
          </div>
          <div onClick={() => navigate("/huatlonglong")} className="features-container">
            <img src={huatLong} style={{ width: "100%" }} alt="" />
          </div>
        </div>
        <div style={{ marginTop: "5px" }} className="px-3 d-flex justify-content-between small-t align-center">
          <p>{t("PointShop")}</p>
          <p>{t("ReferEarn")}</p>
          <p>{t("Badges")}</p>
          <div style={{ marginRight: "5px" }}>
            <p>Huat Long</p>
            <p>Long</p>
          </div>
        </div>
        {/* <div className='grey-box px-3'>
          <div className="mt-1 d-flex">
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>{t('My Submissions')}</h2>
            <Select
              defaultValue={t(getCurrMonth)}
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
                  label: t('January'),
                },
                {
                  value: 1,
                  label: t('February'),
                },
                {
                  value: 2,
                  label: t('March'),
                },
                {
                  value: 3,
                  label: t('April'),
                },
                {
                  value: 4,
                  label: t('May'),
                },
                {
                  value: 5,
                  label: t('June'),
                },
                {
                  value: 6,
                  label: t('July'),
                },
                {
                  value: 7,
                  label: t('August'),
                },
                {
                  value: 8,
                  label: t('September'),
                },
                {
                  value: 9,
                  label: t('October'),
                },
                {
                  value: 10,
                  label: t('November'),
                },
                {
                  value: 11,
                  label: t('December'),
                },
              ]}
            />
          </div>
          <div className="pb-1 d-flex mt-1 xs-t" style={{ alignItems: 'center', justifyContent: 'left' }}>
            <span className="small-t no-wrap">{t('Get 2X Points for First 3 Purchases of the Month')}</span>
          </div>
          <div className="pb-2 d-flex" style={{ alignItems: 'center' }}>
            <div className={`approved-bar ${receipts.length >= 1 ? 'highlight-bar' : ''}`}></div>
            <div className={`approved-bar ${receipts.length >= 2 ? 'highlight-bar' : ''}`}></div>
            <div className={`approved-bar ${receipts.length >= 3 ? 'highlight-bar' : ''}`}></div>
            <h4 className="ml-2 t-orange">{receipts.length ? receipts.length : 0}/3</h4>
          </div>
        </div> */}
        <div className="d-flex px-2">
          <h2 style={{ fontSize: "20px", fontWeight: "600" }} className="mt-1">
            {t("Popular Rewards")}
          </h2>
          <span
            onClick={() => navigate("/pointShop")}
            className="cursor-pointer t-lgrey xs-t mt-2"
            style={{ marginLeft: "auto" }}
          >
            {t("View All")}
          </span>
        </div>
        <div className="x-scrolling d-flex px-2 mt-2" style={{ paddingBottom: "100px" }}>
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
                            width: "80%"
                          }}
                          src={e.reward.imageUrl}
                          alt=""
                        />
                      </div>
                      <p className="align-left font-weight-bold small-t">{e.name}</p>
                      <p
                        className="align-left font-weight-boldish t-grey mb-1"
                        style={{ marginTop: "5px", fontSize: "10px" }}
                      >
                        {e.reward.description}
                      </p>
                      <div className="d-flex justify-content-between">
                        <span className="align-left xs-t">
                          {e.reward.rewardValue} {t("pts")}
                        </span>
                        <div
                          className="plus-btn"
                          onClick={() => {
                            navigate("/reward/info", { state: e });
                          }}
                        >
                          <span className="big-t" style={{ marginBottom: "3px" }}>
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
            As a token of appreciation, we present
            <br />
            you with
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
              navigate("/pointShop", { state: "reward" });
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
