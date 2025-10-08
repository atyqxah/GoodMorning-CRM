import { Button, Modal, message, Tabs } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import BottomBar from "../components/BottomBar";
import backArrow from "../assets/icons/Combined Shape(1).png";
import axiosClient from "../utils/axiosClient";
import pickupAvailable from "../assets/Screenshot 2024-01-27 232447.png";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { convertLinksInText } from "../utils/convertLinksInText";
import RedeemRewardModal from "../components/RedeemRewardModal";
import { useDispatch, useSelector } from "react-redux";
import { saveUser } from "../redux/slices/userSlice";

const RewardInfo = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [showMsg, setShowMsg] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [tncPopup, setTncPopup] = useState(false);
  const product =
    location.state.reward.category[0] === "Product" || location.state.reward.category[0] === "Refill Pack";
  const localtoken = localStorage.getItem("user-token");
  const [activeKey, setActiveKey] = useState("2");
  const instructionsLines = (convertLinksInText(location.state.descriptionTnc).split('\n').filter(line => line.trim() !== ''));
  const [isRedeemModalOpen, setIsRedeemModalOpen] = useState(false);
  const { user } = useSelector((state) => state.user);
  const [isMaxRedeemed, setIsMaxRedeemed] = useState(false);
  const isRedeemable = user?.totalUnitsBalance >= Number(location.state.priceValue)
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const tabItems = [
    {
      key: "1",
      label: (
        <p
          style={{
            color: "black",
            fontWeight: "600"
          }}
          className="fontSize-16 montserrat-16"
        >
          {t("ProductInfo")}
        </p>
      ),
      children: (
        <div>
          <ol
            className="t-grey montserrat-14"
            style={{
              color: "#424242",
              padding: "0 20px",
              fontSize: "14px",
              textAlign: "justify",
              textJustify: "auto",
              fontWeight: "400",
              marginBottom: "60px"
            }}
          >
            <li className="my-1">{t('Go to your shopping cart and select your purchases to "Check Out".')}</li>
            <li className="my-1">{t("At the Checkout page.")}</li>
            <li className="my-1">
              {t(
                'Enter your promotion code on the Gift Card in the "Enter Voucher Code" field and tap on the "Apply" button to redeem your Gift Card.'
              )}
            </li>
            <li className="my-1">
              {t(
                'Once applied, continue to check out by tapping on the "Proceed to Checkout" button for the website or "Place Order" button to continue the payment and complete the purchase.'
              )}
            </li>
          </ol>
        </div>
      )
    },
    {
      key: "2",
      label: (
        <p style={{ fontWeight: "500" }} className="montserrat-16 t-lgrey">
          {t("T&C")}
        </p>
      ),
      children: (
        <div>
          <h4 className="t-grey mt-1 align-left">{t("Terms and Conditions")}</h4>
          <ul
            className="t-grey px-2 small-t montserrat-14"
            style={{
              color: "#424242",
              textAlign: "justify",
              textJustify: "auto",
              fontWeight: "400",
              marginBottom: "60px"
            }}
          >
            <li className="my-1">{t("Only ONE (1) Reload PIN Reward can be used per reload")}.</li>
            <li className="my-1">
              {t(
                'To utilize the Reload Pin, log in on the microsite. At "Rewards", tap on the "View Now" button under your rewards. Then, tap on the copy icon next to the Voucher Code of the respective rewards and follow the steps provided'
              )}
              .
            </li>
            <li className="my-1">
              {t(
                "Used Reload Pin Reward are non-reversible. Once used, the amount is not exchangeable nor refundable for credits, cash or such replacement in part or in full."
              )}
            </li>
            <li className="my-1">
              {t(
                "TNG Digital will not in any way contact users for any personal information or account credentials for this Campaign."
              )}
            </li>
          </ul>
        </div>
      )
    }
  ];

   useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/users/details");

        if (res) dispatch(saveUser(res.data.data.personalInfo));
        
      } catch (error) {
        console.log(error);
      }
    };
    check();
  }, []);


  useEffect(() => {
    if (!localtoken) navigate("/landing");
  }, []);

  const handleChange = key => {
    setActiveKey(key);
  };

    useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/users/details");

        if (res) dispatch(saveUser(res.data.data.personalInfo))
      } catch (error) {
        message.error(error.message);
      }
    };
    check();
    
    const fetchDataForCurrentMonth = async () => {
      try {
        // const currentMonth = new Date().getMonth() + 1;
        const res = await axiosClient.get("/order/get");
        if (res) {
          const today = new Date();
          const firstDay = new Date(today.getFullYear(), today.getMonth(), 1, 0, 0, 0, 0);
          const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);

          const products = res.data.checkProduct
            .map(order => order.orderItem)
            .flat()
            .filter(item => new Date(item.createdAt) >= firstDay && new Date(item.createdAt) <= lastDay)
            .reduce((total, orderItem) => total + parseInt(orderItem.qty), 0);

          const vouchers = res.data.checkVoucher.filter(
            voucher =>
              voucher.sourceType === "ORDER" &&
              new Date(voucher.createdAt) >= firstDay &&
              new Date(voucher.createdAt) <= lastDay
          ).length;

          const totalRedeemed = products + vouchers;
          setIsMaxRedeemed(totalRedeemed >= 3);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error as needed
      }
    };
    fetchDataForCurrentMonth();
  }, []);

  const handleAddToCart = () => {
    // Prevent multiple clicks while the action is processing
    if (isAddingToCart) {
      return;
    }

    const params = {
      shopItemId: location.state.id,
      qty: 1
    };

    axiosClient
      .post("/carts", params)
      .then(res => {
        navigate("/cart");
      })
      .catch(err => {
        console.error("handleAddToCart: ", err);
        // message.error(err?.message || 'Error occur on add to cart.');
        message.error("Rewards is unavailable");
      })
      .finally(() => setIsAddingToCart(false));
  };

  const redeemVoucher = async () => {
    setIsLoading(true);
    await axiosClient.post("orders-direct", {
      shopItemId: location.state.id,
      qty: 1,
      currency: "WALLET",
      totalPrice: Number(location.state.priceValue) * ((100 - user.tier.discountRate) / 100), //* Goodmorning project has discount
      total: Number(location.state.priceValue) * ((100 - user.tier.discountRate) / 100),
      description: true,
      type: "WALLET_SHOP"
    }).then(() => {
      navigate("/success");
    }).catch(err => {
      console.error("redeemVoucher: ", err);
      message.error(err?.response?.data?.message || 'Error occur on redeem voucher.');
    })
  };

  return (
    <div >
      {isRedeemModalOpen && <RedeemRewardModal isMaxRedeemed={isMaxRedeemed} isOpen={isRedeemModalOpen} onClose={() => setIsRedeemModalOpen(false)} isRedeemable={isRedeemable} onConfirm={async () => await redeemVoucher()} isLoading={isLoading} />}
      <div
      // className="mt-3"
      >
        <div
          style={{
            paddingBottom: "10px",
            paddingTop: "80px"
          }}
        >
          <img className="d-block ml-4 cursor-pointer" onClick={() => navigate(-1)} src={backArrow} alt="" />
          <img className="fit-contain" src={location?.state?.reward?.imageUrl} alt="" style={{ width: "200px" }} />
        </div>
      </div>
      <WhatsAppHotline />

      <div
        className="px-2 pt-2 mt-2"
        style={{
          paddingBottom: "200px",
          boxShadow: " 0px 0px 4px 0px rgba(0, 0, 0, 0.25)"
        }}
      >
        <h1 className="mt-2 align-left montserrat" style={{ fontSize: "24px" }}>
          {product ? `GoodMorning® ${location.state.name}` : location?.state?.name}
        </h1>
        {product ? (
          <img src={pickupAvailable} className="fit-contain half-width align-left d-block my-1" alt="" />
        ) : null}
        {product ? (
          <div className="mt-1">
            <div style={{ justifyContent: "space-between", display: "flex" }}>
              <div>
                <p
                  style={{
                    color: product ? "black" : "#777",
                    fontWeight: "600"
                  }}
                  className="fontSize-16 montserrat-16"
                  // onClick={() => handleToggleType('Product')}
                >
                  {t("ProductInfo")}
                </p>
              </div>
            </div>
            {product ? (
              <div className="mt-1">
                {instructionsLines.map((line, index) => (
                  <p className="align-left t-grey montserrat-14" dangerouslySetInnerHTML={{ __html: line }} key={index}/>
                  /* Plant-Based Complete Nutrition Beverage, 18 Multi-grains, 28 Vitamins and Minerals, Protein + CaHMB,
                  High Dietary Fibre, Omega 3 & 6, Lutein, Prebiotics FOS, Low GI, Gluten Free, Lactose Free,
                  Cholesterol Free, No 1 Multi-Grain Beverage Brand in Malaysia */
                  ))}
              </div>
            ) : null}
          </div>
        ) : (
          <Tabs activeKey={activeKey} items={tabItems} onChange={handleChange} />
        )}
      </div>

      <div className="add-to-cart-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "20px"
          }}
        >
          <div className="ml-3">
            <span className="montserrat font-weight-bold" style={{ fontSize: "48px" }}>
              {location?.state?.priceValue}
            </span>
            <span
              className="montserrat"
              style={{
                fontWeight: "none",
                marginLeft: "5px",
                fontSize: "32px"
              }}
            >
              {t("pts")}
            </span>
          </div>
          {location.state.reward.type === 'VOUCHER' ? (
            <div className="mr-2 mt-1">
              <Button
                onClick={() => {
                  setIsRedeemModalOpen(true);
                  // setIsAddingToCart(true);
                  // handleAddToCart();
                }}
                style={{
                  height: "40px",
                  backgroundColor: "white",
                  border: "none",
                  borderRadius: "5px",
                  fontWeight: "500"
                }}
                className="align-center t-orange montserrat-16"
              >
                Redeem
              </Button>
            </div>
          ) : (
            <div className="mr-2 mt-1">
              <Button
                loading={isAddingToCart}
                style={{
                  height: "40px",
                  backgroundColor: "white",
                  border: "none",
                  borderRadius: "5px",
                  fontWeight: "500"
                }}
                className="align-center t-orange montserrat-16"
                onClick={() => {
                  setIsAddingToCart(true);
                  handleAddToCart();
                  console.log(location.state);
                }}
              >
                {t("Add To Cart")}
              </Button>
            </div>
          )}
        </div>
      </div>
      {showMsg && (
        <div
          style={{
            position: "fixed",
            bottom: "170px",
            left: "50%",
            transform: "translateX(-50%)",
            padding: "8px 20px",
            backgroundColor: "#ABEA9A",
            color: "#2B7218",
            borderRadius: "22px",
            boxShadow: "0px 2px 12px 0px rgba(0, 0, 0, 0.12)",
            textAlign: "center"
          }}
          className="add-to-cart-width"
        >
          Added to cart successfully!
        </div>
      )}
      <Modal
        open={tncPopup}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        onCancel={() => setTncPopup(false)}
      >
        <div>
          <h4 className="t-grey mt-1 align-left">{t("Terms and Conditions")}</h4>
          <ul
            className="t-grey px-2 small-t montserrat-14"
            style={{
              color: "#424242",
              textAlign: "justify",
              textJustify: "auto",
              fontWeight: "400",
              marginBottom: "60px"
            }}
          >
            <li className="my-1">{t("Only ONE (1) Reload PIN Reward can be used per reload")}.</li>
            <li className="my-1">
              {t(
                'To utilize the Reload Pin, log in on the microsite. At "Rewards", tap on the "View Now" button under your rewards. Then, tap on the copy icon next to the Voucher Code of the respective rewards and follow the steps provided'
              )}
              .
            </li>
            <li className="my-1">
              {t(
                "Used Reload Pin Reward are non-reversible. Once used, the amount is not exchangeable nor refundable for credits, cash or such replacement in part or in full."
              )}
            </li>
            <li className="my-1">
              {t(
                "TNG Digital will not in any way contact users for any personal information or account credentials for this Campaign."
              )}
            </li>
          </ul>
        </div>{" "}
      </Modal>
      <BottomBar page={"pointShop"} />
    </div>
  );
};

export default RewardInfo;
