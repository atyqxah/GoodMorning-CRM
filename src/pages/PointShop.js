import { useEffect, useState } from "react";
import coin from "../assets/icons/Group 21(1).png";
import BottomBar from "../components/BottomBar";
import { Button, message } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import clipboard from "../assets/icons/copy.png";
import successIcon from "../assets/icons/Frame 22442.png";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { saveUser } from "../redux/slices/userSlice";
import { objectToURLSearchParamsString } from "../utils/axiosHelper";
import backArrow from "../assets/icons/Combined Shape(1).png";
import cart from "../assets/icons/Vector.png";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { addMonths } from "date-fns";
import outOfStock from "../assets/outOfStock.png";

const PointShop = () => {
  const localtoken = localStorage.getItem("user-token");
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.user);
  const [tab, setTab] = useState(location.state ? location.state : "point");
  const [error, setError] = useState("");
  const [copyModal, setCopyModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(t("All"));
  const [shopItems, setShopItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [userCart, setUserCart] = useState([]);
  const [totalPoint, setTotalPoint] = useState(0);
  const [voucher, setVoucher] = useState([]);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    if (!localtoken) navigate("/landing");
  }, []);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/users/details");

        if (res) {
          dispatch(saveUser(res.data.data.personalInfo));
          // console.log(res.data)
        }
      } catch (error) {
        console.log(error);
        setError(error.response.data.error);
      }
    };
    check();
    const fetchDataForCurrentMonth = async () => {
      try {
        // const currentMonth = new Date().getMonth() + 1;
        const res = await axiosClient.get("/order/get");
        if (res) {
          // console.log(res.data);
          setProduct(res.data.checkProduct);
          setVoucher(res.data.checkVoucher);
          // console.log(res.data.checkVoucher)
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle error as needed
      }
    };
    fetchDataForCurrentMonth();
  }, []);

  useEffect(() => {
    getShopItemsWithQueries(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get("/carts/summary")
        .then((result) => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) && setUserCart(result.data.data.cartItems);

            setTotalPoint(result.data.data.totalPoints || 0);
          } else {
            console.error("result: ", result);
          }
        })
        .catch((err) => {
          console.error("fetchuserCartSummary: ", err);
          message.error(err?.message || "Error occur on fetching carts");
        });
    };
    fetchuserCartSummary();
  }, []);
  // console.log(userCart)
  // console.log(totalPoint)

  const handleOnSelectCategory = (_cate) => {
    setSelectedCategory(_cate);
  };

  const getShopItemsWithQueries = (_selectedCategory) => {
    const query = {
      // DEFAULT:
      rewardTypes: ["VOUCHER", "PRODUCT"], //only show purchase able rewards

      // CUSTOM FILTER:
      ...(_selectedCategory &&
        _selectedCategory !== "All" && {
          category: _selectedCategory,
        }),
    };

    const stringQuery = objectToURLSearchParamsString(query);

    axiosClient
      .get("/shop-items?" + stringQuery)
      .then((res) => res.data)
      .then(({ data }) => {
        if (data) {
          if (data?.shopItems) {
            setShopItems(data?.shopItems);
          }
          if (data?.categories) {
            setCategories(data?.categories.filter((category) => category !== "CAMPAIGN"));
          }
        }
      })
      .catch((err) => {
        console.error("getShopItemsWithQueries: ", err);
      });
  };

  const handleStock = (e) => {
    if (e.reward.qtyUsed >= e.reward.qtyMax) {
      return;
    }
    navigate("/reward/info", { state: e });
  };

  const handleVoucherReveal = async (voucherItem) => {
    const dateString = voucherItem?.rewardInstance?.createdAt;
    const date = new Date(dateString);
    const expiryDate = addMonths(date, 3);
    const today = new Date();

    if (!voucherItem.rewardInstance.usedAt) {
      try {
        const res = await axiosClient.post("/voucher/check", {
          id: voucherItem.rewardInstance.id,
          value: voucherItem.rewardInstance.value,
        });

        setVoucher((prevVouchers) =>
          prevVouchers.map((v) =>
            v.rewardInstance.id === voucherItem.rewardInstance.id
              ? {
                  ...v,
                  rewardInstance: {
                    ...v.rewardInstance,
                    usedAt: new Date().toISOString(),
                  },
                }
              : v
          )
        );

        navigator.clipboard.writeText(voucherItem.rewardInstance.value);
        setCopyModal(true);
        setTimeout(() => {
          setCopyModal(false);
        }, 3000);
      } catch (error) {
        console.error("Error revealing voucher:", error);
        message.error("Failed to reveal voucher");
      }
    }
  };

  return (
    <div id="pointShop-page">
      <div className="d-flex justify-content-between mt-1 px-3" style={{ alignItems: "center" }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <div className="pos-rel">
          <img src={cart} style={{ width: "24px" }} onClick={() => navigate("/cart")} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <div className="px-4 align-left t-orange">
        <h3 className="mt-5 bauhaus" style={{ fontSize: "24px" }}>
          {t("My Points")}
        </h3>
        <img style={{ width: "56px" }} className="mt-1 fit-contain" src={coin} alt="" />
        <h1 className="mt-1 ml-1 bauhaus" style={{ display: "inline", fontSize: "64px" }}>
          {user?.totalUnitsBalance}
        </h1>
      </div>
      <div className="d-flex font-weight-bold m-auto t-orange mt-2" style={{ width: "90%", justifyContent: "center" }}>
        <div onClick={() => setTab("point")} className={`montserrat point-tab ${tab === "point" ? "selected-tab" : ""}`} style={{ fontSize: "18px" }}>
          {t("PointShop")}
        </div>
        <div onClick={() => setTab("reward")} style={{ marginLeft: "5px", fontSize: "18px" }} className={`montserrat point-tab ${tab === "reward" ? "selected-tab" : ""}`}>
          {t("My Rewards")}
        </div>
      </div>
      {tab === "point" ? (
        <div className="point-rewards pt-2">
          <div style={{ width: "25%" }}>
            <ul className="full-width">
              {["All", ...categories].sort().map((category, index) => {
                return (
                  <li
                    key={index}
                    className={`
                    montserrat-14 mb-3 t-lgrey m-auto small-t
										${selectedCategory === category ? "filter-active" : ""}`}
                    style={{ maxWidth: "90px" }}
                    onClick={() => handleOnSelectCategory(category)}
                  >
                    {category}
                  </li>
                );
              })}
            </ul>
          </div>
          <div style={{ flexGrow: "1", height: "65vh", overflowY: "scroll", paddingBottom: "100px" }} className="px-2">
            {shopItems && shopItems.length
              ? shopItems.map((e, i) => {
                  const isOutOfStock = e.reward.qtyUsed >= e.reward.qtyMax;
                  return (
                    <div key={i} className="mb-1">
                      <div
                        className="d-flex px-1 py-2 reward-points"
                        style={{
                          backgroundColor: "white",
                          borderRadius: "10px",
                          boxShadow: "0px 0px 4px 0px #00000040",
                          position: "relative",
                        }}
                        onClick={() => handleStock(e)}
                      >
                        <div style={{ position: "relative", width: "80px" }}>
                          <img
                            style={{
                              objectFit: "contain",
                              borderRadius: "10px",
                              width: "60px",
                            }}
                            src={e.reward.imageUrl}
                            alt=""
                          />
                          {isOutOfStock && (
                            <div
                              style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <img
                                src={outOfStock}
                                alt="Out of Stock"
                                style={{
                                  maxWidth: "100%",
                                  maxHeight: "100%",
                                  objectFit: "contain",
                                }}
                              />
                            </div>
                          )}
                        </div>
                        <div className="pl-1 d-flex" style={{ flexGrow: "1", flexDirection: "column", gap: "5px" }}>
                          <p className="align-left font-weight-bold small-t montserrat-14">{e.name}</p>
                          <p className="align-left font-weight-boldish t-grey montserrat" style={{ fontSize: "10px" }}>
                            {e.reward.description}
                          </p>
                          <div className="d-flex half-width justify-content-between" style={{ width: "90%" }}>
                            <span className="align-left xs-t montserrat-14">
                              {e.priceValue} {t("pts")}
                            </span>
                            <div
                              className="plus-btn small"
                              style={{
                                backgroundColor: isOutOfStock ? "#9c9c9c" : "#fe5000",
                              }}
                            >
                              <span className="small-t" style={{ marginBottom: "3px" }}>
                                +
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              : null}
          </div>
        </div>
      ) : (
        <div
          className="submission-rewards px-3 pt-2"
          style={{
            background: "#fff3ed",
            height: "100vh",
            overflowY: "scroll",
            paddingBottom: "150px",
          }}
        >
          {voucher && voucher.length
            ? voucher.map((e, i) => {
                const dateString = e?.rewardInstance?.createdAt;
                const date = new Date(dateString);
                const monthsToAdd = 3;
                const expiryDate = addMonths(date, monthsToAdd);
                const today = new Date();
                const formattedExpDate = new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }).format(expiryDate);

                // Check if voucher is expired
                const isExpired = today > expiryDate;

                return (
                  <div key={i} className="reward-card">
                    <div onClick={() => navigate("/redeem/details", { state: e })} className="d-flex justify-content-between">
                      <img style={{ width: "64px" }} className="fit-contain" src={e?.rewardInstance?.reward?.imageUrl} alt="" />
                      <div style={{ width: "60%" }} className="mr-0 ml-1">
                        <h4 className="montserrat font-weight-bold align-left">{e?.rewardInstance?.reward?.name}</h4>
                        <p className="t-blk align-left xs-t montserrat-12">Touch 'n Go eWallet Reload PIN valued at RM{e?.rewardInstance?.reward?.name.split(" ")[1]}.</p>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between mt-1">
                      <div>
                        <p className="xs-t mt-2 t-grey montserrat-12">
                          {t("exp")} {formattedExpDate}
                        </p>
                      </div>
                      <div style={{ margin: "auto 0", width: "45%" }}>
                        <div
                          className="px-1 py-1 center-content"
                          style={{
                            cursor: isExpired ? "cursor-not-allowed" : "cursor-pointer",
                            backgroundColor: isExpired ? "white" : "#fe5000",
                            color: isExpired ? "#9c9c9c" : "white",
                            border: isExpired ? "1px solid #9c9c9c" : "1px solid #fe5000",
                            borderRadius: "8px",
                          }}
                          onClick={() => {
                            if (!isExpired) {
                              handleVoucherReveal(e);
                            }
                          }}
                        >
                          <p
                            style={{
                              marginRight: "5px",
                            }}
                          >
                            {isExpired ? "Voucher Expired" : e?.rewardInstance?.usedAt ? e?.rewardInstance?.value : "Tap to Reveal"}
                          </p>
                          {!isExpired && !e?.rewardInstance?.usedAt && <img src={clipboard} className="fit-contain" style={{ width: "16px" }} alt="" />}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            : null}
          {product && product.length
            ? product.map((e) =>
                e.orderItem.map((item, index) =>
                  Array.from({ length: item.qty }, (_, i) => {
                    return (
                      <div key={`${index}-${i}`} className="reward-card">
                        <div className="d-flex justify-content-between">
                          <img style={{ width: "64px" }} className="fit-contain" src={item.shopItem?.reward?.imageUrl} alt="" />
                          <div style={{ width: "80%" }} className="mr-0 ml-1">
                            <h4 className="montserrat font-weight-bold align-left mont">{item.shopItem?.reward?.name}</h4>
                            <p className="t-blk align-left xs-t montserrat-12">The reward will be shipped within 14 working days.</p>
                          </div>
                        </div>
                        <div className="d-flex justify-content-between mt-1">
                          <div>
                            <p className="xs-t mt-2 t-grey montserrat-12">
                              Redeemed On:{" "}
                              {new Date(item.createdAt).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          {/* <div
                        style={{ margin: "auto 0", width: '45%' }}
                      >
                        <div
                          className="px-1 py-1 center-content cursor-pointer t-white"
                          style={{
                            backgroundColor: "#fe5000",
                            borderRadius: "8px",
                          }}
                          onClick={() => {
                            if (e.type !== "sPay") {
                              navigator.clipboard.writeText(e?.rewardInstance?.value);
                              setCopyModal(true)
                              setTimeout(() => {
                                setCopyModal(false);
                              }, 3000);
                            }
                          }}
                        >
                          <p style={{ marginRight: "5px", color: '#feeae0' }}>{e?.rewardInstance?.value}</p>
                          <img
                            src={clipboard}
                            className="fit-contain"
                            style={{ width: "16px" }}
                            alt=""
                          />
                        </div>
                      </div> */}
                        </div>
                      </div>
                    );
                  })
                )
              )
            : null}
        </div>
      )}
      {copyModal ? (
        <div className="copied">
          <img src={successIcon} style={{ width: "30%" }} className="d-block m-auto mb-1" alt="" />
          <p className="align-center t-white font-weight-bold">{t("copied")}</p>
        </div>
      ) : null}
      {tab === "point" ? (
        <div className="total-points-display">
          <div>
            <p className="align-left montserrat-14">
              {userCart.length} {t("Items")}
            </p>
            <h1 className="bauhaus uppercase align-left montserrat" style={{ fontSize: "32px" }}>
              {t("pts")} {totalPoint}
            </h1>
          </div>
          <div className="d-flex" style={{ alignItems: "start" }}>
            <Button
              onClick={() => navigate("/cart")}
              style={{ borderRadius: "25px", width: "100%", fontWeight: "bold", height: "45px", fontSize: "18px" }}
              className="mt-1 d-block px-3 landing-btn montserrat"
            >
              {t("View Cart")}
            </Button>
          </div>
        </div>
      ) : null}
      <BottomBar page={"pointShop"} />
    </div>
  );
};

export default PointShop;
