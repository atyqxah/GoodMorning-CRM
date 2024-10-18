import { useNavigate } from "react-router-dom";
import backArrow from "../assets/icons/Combined Shape(1).png";
import { Modal, Button, message, Checkbox } from "antd";
import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import CartItem from "../components/CartItem";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { saveUser } from "../redux/slices/userSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { user } = useSelector(state => state.user);
  const navigate = useNavigate();
  const [redeem, setRedeem] = useState(false);
  const [userCart, setUserCart] = useState([]);
  const [totalPoint, setTotalPoint] = useState(0);
  const [isAbleToCheckout, setIsAbleToCheckout] = useState(false);
  const [cartsSummaryErrors, setCartsSummaryErrors] = useState([]);
  const [selectedCarts, setSelectedCarts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [forceRenderKey, setForceRenderKey] = useState(0);
  const localtoken = localStorage.getItem("user-token");
  const [discountRate, setDiscountRate] = useState(null);
  const [discountedPoints, setDiscountedPoints] = useState(0);
  const [address, setAddress] = useState([]);
  const [redeemed, setRedeemed] = useState(0);

  useEffect(() => {
    if (!localtoken) navigate("/landing");
  }, []);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/users/details");

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo));
          setAddress(res.data.data.addressInfo);
        }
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

          // const products = res.data.checkProduct
          // 	.map(product => product.orderItem)
          // 	.flat()
          // 	.map(item => item.createdAt);
          // const vouchers = res.data.checkVoucher.map(voucherHistory => voucherHistory.createdAt);

          // const newArr = [...products, ...vouchers].filter(
          // 	date => new Date(date) >= firstDay && new Date(date) <= lastDay
          // );

          // console.log({ products, vouchers });
          // console.log(newArr);
          setRedeemed(totalRedeemed);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error as needed
      }
    };
    fetchDataForCurrentMonth();
  }, []);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/discounts");

        if (res) {
          // filter by type tier just to be sure
          // check if user tierId match
          const data = res.data.data;
          const filterData = data.filter(e => e.type === "TIER");
          const checkTier = filterData.filter(i => i.id === user?.tier?.id);
          // dispatch(saveUser(res.data.data.personalInfo))
        }
      } catch (error) {
        message.error(error.message);
      }
    };
    check();
  }, []);

  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get("/carts/summary")
        .then(result => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) && setUserCart(result.data.data.cartItems);

            (result.data.data.isAbleToCheckout !== undefined || result.data.data.isAbleToCheckout !== null) &&
              setIsAbleToCheckout(result.data.data.isAbleToCheckout);

            setTotalPoint(result.data.data.subTotal || 0);
            setDiscountedPoints(result.data.data.totalPoints || 0);

            Array.isArray(result.data.data.cartsSummaryErrors) &&
              setCartsSummaryErrors(result.data.data.cartsSummaryErrors);

            Array.isArray(result.data.data.selectedCarts) && setSelectedCarts(result.data.data.selectedCarts);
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
  }, [forceRenderKey, discountedPoints]);

  useEffect(() => {
    if (user?.tier?.discountRate) {
      const userDiscountRate = user.tier.discountRate / 100;
      setDiscountRate(userDiscountRate);
      // setDiscountedPoints(discount)
      // console.log(discountedPoints)
    }
  }, [totalPoint]);

  const productCarts = userCart.filter(_cart => _cart?.shopItem?.reward?.type === "PRODUCT");

  const voucherCarts = userCart.filter(_cart => _cart?.shopItem?.reward?.type === "VOUCHER");

  const handleConfirm = () => {
    setIsLoading(true);
    setRedeem(false);

    if (
      redeemed +
        userCart.filter(cart => cart.isSelected).reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
      3
    ) {
      alert("You have already reached maximum 3 redemptions of the month");
      setIsLoading(false);
      return;
    }

    if (!address.length) {
      navigate("/add/address", {
        state: {
          currency: "WALLET",
          total: !discountedPoints ? totalPoint : discountedPoints,
          type: "WALLET_SHOP",
          item: "PRODUCT"
        }
      });
      return;
    }

    const add = address
      .map(function (e) {
        return e;
      })
      .sort()
      .reverse()[0];
    axiosClient
      .post("/orders", {
        currency: "WALLET",
        total: !discountedPoints ? totalPoint : discountedPoints,
        type: "WALLET_SHOP",
        ...(add.id && { addressId: add.id })
      })
      .then(result => {
        if (result?.data?.data) {
          navigate("/success");
        } else {
          console.error("result: ", result);
        }
      })
      .catch(err => {
        console.error("fetchUserCartsSummary: ", err);
        message.error(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div id="cart-page" className="px-3">
      <div className="d-flex mt-5" style={{ alignItems: "center" }}>
        <img
          style={{ marginRight: "auto" }}
          onClick={() => navigate(-1)}
          src={backArrow}
          className="fit-contain"
          alt=""
        />
        <h2 style={{ marginRight: "auto", fontSize: "27px"}} className="bauhaus">
          {t("Cart")}
        </h2>
      </div>
      <WhatsAppHotline />

      <div className="mt-2">
        {userCart && userCart.length ? (
          <>
            {/* VOUCHER CART ITEMS */}
            <div style={{ marginBottom: "10%" }}>
              {React.Children.toArray(
                voucherCarts.map(item => (
                  <CartItem
                    setForceRenderKey={setForceRenderKey}
                    setUserCart={setUserCart}
                    setIsLoading={setIsLoading}
                    forceRenderKey={forceRenderKey}
                    data={item}
                  />
                ))
              )}
            </div>
            {/* PRODUCT CART ITEMS */}
            <div style={{ marginBottom: "10%" }}>
              {React.Children.toArray(
                productCarts.map(item => (
                  <CartItem
                    setForceRenderKey={setForceRenderKey}
                    setUserCart={setUserCart}
                    setIsLoading={setIsLoading}
                    forceRenderKey={forceRenderKey}
                    data={item}
                  />
                ))
              )}
            </div>

            {/* TOTAL AND POINT */}
            {user?.tier?.id === "e135f310-4e24-4b50-9d1a-eae2a1327bd2" ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between" }} className="mt-3 montserrat">
                  <div>
                    <p style={{ fontSize: "20px", fontWeight: "300" }}>{t("Total")}: </p>
                  </div>
                  <div>
                    <p style={{ fontSize: "20px", fontWeight: "700" }}>
                      {totalPoint} {t("Points")}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between" }} className="mt-1 montserrat">
                  <div>
                    <p style={{ fontSize: "20px", fontWeight: "300" }}>{t("Subtotal")}: </p>
                  </div>
                  <div>
                    <p style={{ fontSize: "20px", fontWeight: 700 }}>
                      {totalPoint} {t("Points")}
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }} className="mt-1 montserrat">
                  <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
                    <p style={{ fontSize: "15px", fontWeight: "300" }}>
                      {" "}
                      {t("Discount")} (V{user?.tier?.name} -{user?.tier?.discountRate}%):{" "}
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: "20px" }}>
                      - {totalPoint * discountRate} {t("Points")}
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }} className="mt-1 montserrat">
                  <div>
                    <p style={{ fontWeight: "300", fontSize: "20px" }}>{t("Total")}: </p>
                  </div>
                  <div>
                    <p style={{ fontSize: "20px", fontWeight: 700 }}>
                      {discountedPoints} {t("Points")}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SHOW CARTS ERROR IF ANY */}
            {cartsSummaryErrors.length > 0 &&
              React.Children.toArray(
                cartsSummaryErrors.map(_err => (
                  <p
                    style={{
                      color: "red",
                      textAlign: "center",
                      marginTop: "10px"
                    }}
                  >
                    {_err}
                  </p>
                ))
              )}

            {/* SHOW ERROR IF ANY */}
            {redeemed +
              userCart.filter(cart => cart.isSelected).reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
            3 ? (
              <p
                style={{
                  color: "red",
                  textAlign: "center",
                  marginTop: "10px"
                }}
              >
                You have already reached maximum 3 redemptions of the month
              </p>
            ) : null}

            {/* CHECKOUT */}
            <div className="mt-5">
              <Button
                disabled={
                  !isAbleToCheckout ||
                  redeemed +
                    userCart
                      .filter(cart => cart.isSelected)
                      .reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
                    3
                }
                className="landing-btn montserrat"
                onClick={() => setRedeem(true)}
                style={{fontSize: "18px"}}
              >
                {t("Checkout")}
              </Button>
            </div>
          </>
        ) : (
          <div style={{ paddingTop: "120px" }}>
            <h1 className="t-orange text-center mt-2" style={{ fontSize: "25px" }}>
              {t("Your Cart is Currently Empty")}
            </h1>
            <p className="text-center mt-2 ml-3 mr-3 fontSize-16">{t("BeforeProceed")}</p>
            <div className="mt-5" style={{ display: "flex", justifyContent: "center" }}>
              <Button
                style={{
                  backgroundColor: "#f66522",
                  border: "none",
                  color: "white",
                  height: "45px",
                  width: "70%",
                  fontWeight: "700"
                }}
                onClick={() => navigate("/pointshop")}
              >
                {t("Return to Point Shop")}
              </Button>
            </div>
          </div>
        )}
      </div>
      <Modal
        open={redeem}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        centered
        closable={false}
        onCancel={() => setRedeem(false)}
      >
        <div className="align-center">
          <h2 className="mt-2 montserrat" style={{fontSize: "20px"}}>{t("Redeem Reward")}</h2>
          <p className="mt-1 t-grey montserrat-14">{t("ConfirmRedeem")}</p>
          <Button
            onClick={() => setRedeem(false)}
            className="border-btn montserrat"
            style={{ width: "40%", borderRadius: "12px", fontWeight: "700", fontSize: "18px" }}
          >
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleConfirm}
            style={{ fontWeight: "700", width: "40%", borderRadius: "12px", fontSize: "18px" }}
            className="ml-2 landing-btn montserrat"
          >
            {t("Confirm")}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Cart;
