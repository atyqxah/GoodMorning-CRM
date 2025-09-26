import { useTranslation } from "react-i18next";
import { FormOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button, Modal, message } from "antd";
import backArrow from "../assets/icons/Combined Shape(1).png";
import { useLocation, useNavigate } from "react-router-dom";
import WhatsAppHotline from "../components/HotlineButton";
import { useDispatch } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { useEffect, useState } from "react";
import { saveUser } from "../redux/slices/userSlice";

function Address() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [addresses, setAddresses] = useState([]);
  const [isDelete, setIsDelete] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [redeem, setRedeem] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get("/users/details");
        if (res) {
          dispatch(saveUser(res.data.data.personalInfo));
          setAddresses(res.data.data.addressInfo);
        }
      } catch (error) {
        message.error(error.message);
      }
    };
    check();
  }, [dispatch]);

  const deleteAddress = async (item) => {
    setSelectedAddress(null);
    setIsDelete(false);
    try {
      await axiosClient.post("/address/update", {
        addrUpdate: item,
        addrDelete: true,
      });

      item.markedForDeletion = true;
      setAddresses((prevAddresses) =>
        prevAddresses.filter((address) => address.id !== item.id)
      );
    } catch (error) {
      console.error("Error deleting address:", error);
    }
  };

  const handleConfirm = () => {
    setRedeem(false);

    if (
      redeemed +
        userCart
          ?.filter((cart) => cart.isSelected)
          .reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
      3
    ) {
      alert("You have already reached maximum 3 redemptions of the month");
      return;
    }

    //! Set error instead
    if (!addresses.length) {
      navigate("/add/address", {
        state: {
          currency: "WALLET",
          total: !discountedPoints ? totalPoint : discountedPoints,
          type: "WALLET_SHOP",
          item: "PRODUCT",
        },
      });
      return;
    }

    axiosClient
      .post("/orders", {
        currency: "WALLET",
        total: !discountedPoints ? totalPoint : discountedPoints,
        type: "WALLET_SHOP",
        ...(selectedAddress.id && { addressId: selectedAddress.id }),
      })
      .then((result) => {
        if (result?.data?.data) {
          navigate("/success");
        } else {
          console.error("result: ", result);
        }
      })
      .catch((err) => {
        console.error("fetchUserCartsSummary: ", err);
        message.error(err.message);
      })
  };

  if (location.state === null) return navigate("/home");

  const { isAbleToCheckout, redeemed, discountedPoints, userCart, totalPoint } =
    location.state;

  return (
    <div className="px-3">
      <div className="d-flex mt-5" style={{ alignItems: "center" }}>
        <img
          style={{ marginRight: "auto" }}
          onClick={() => navigate(-1)}
          src={backArrow}
          className="fit-contain"
          alt=""
        />
        <h2
          style={{ marginRight: "auto", fontSize: "27px" }}
          className="bauhaus"
        >
          {t("Address")}
        </h2>
      </div>
      <WhatsAppHotline />

      <div className="mx-1 mt-2">
        {addresses.map((address, index) => {
          return (
            <div key={index}>
              <div style={{ justifyContent: "left" }}>
                <div
                  style={{
                    border:
                      address.id === selectedAddress?.id
                        ? "1px solid #fe5000"
                        : "none",
                  }}
                  className="selectable-address-card"
                  onClick={() => setSelectedAddress(address)}
                >
                  <div className="align-left">
                    <div className="d-flex justify-content-between">
                      <p
                        style={{ fontSize: "18px" }}
                        className="font-weight-bold montserrat"
                      >
                        {address?.name || "N/A"}
                      </p>
                      <div
                        style={{ textAlign: "right" }}
                        onClick={() => setIsDelete(true)}
                      >
                        <div
                          className="delete-address-btn"
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <DeleteOutlined />
                        </div>
                      </div>
                    </div>
                    <p
                      className="full-width montserrat"
                      style={{ color: "#64656A", fontSize: "16px" }}
                    >
                      {address.line1} {address.line2},<br />
                      {address.postcode}, {address.city}
                    </p>
                    <p
                      className="fontSize-16 montserrat"
                      style={{ color: "#64656A", fontSize: "16px" }}
                    >
                      {address.phone}
                    </p>
                    <div style={{ textAlign: "right" }}>
                      <div
                        onClick={() =>
                          navigate("/update/address", { state: address })
                        }
                        className="edit-address-btn center-content"
                      >
                        <FormOutlined />
                        <span
                          style={{
                            marginLeft: "5px",
                            fontWeight: "500",
                            fontSize: "14px",
                          }}
                          className="montserrat"
                        >
                          {t("EditAddress")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Modal
                open={isDelete}
                centered
                footer={null}
                width={300}
                closable={false}
              >
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <img src="" alt="" style={{ width: "20%" }}></img>
                </div>
                <br />
                <div
                  className="t-orange"
                  style={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    textAlign: "center",
                  }}
                >
                  {t("Are you sure you want to delete this address info?")}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  <Button
                    onClick={() => deleteAddress(address)}
                    className="landing-btn"
                  >
                    {t("Yes")}
                  </Button>
                  <Button
                    onClick={() => setIsDelete(false)}
                    className="border-btn"
                  >
                    {t("No")}
                  </Button>
                </div>
              </Modal>
            </div>
          );
        })}
        <div className="mt-2" style={{ marginBottom: "40px" }}>
          {addresses.length < 5 ? (
            <p
              style={{
                width: "fit-content",
                margin: "auto",
                padding: "0 10px",
                cursor: "pointer",
              }}
              className="align-center t-orange font-weight-bold"
              onClick={() => navigate("/add/address")}
            >
              {t("AddAddress")}
            </p>
          ) : null}
        </div>
      </div>
      <Button
        disabled={
          !isAbleToCheckout ||
          !selectedAddress ||
          redeemed +
            userCart
              ?.filter((cart) => cart.isSelected)
              .reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
            3
        }
        className="landing-btn montserrat"
        onClick={() => setRedeem(true)}
        style={{ fontSize: "18px" }}
      >
        {t("Checkout")}
      </Button>

      <Modal
        open={redeem}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        centered
        closable={false}
        onCancel={() => setRedeem(false)}
      >
        <div className="align-center">
          <h2 className="mt-2 montserrat" style={{ fontSize: "20px" }}>
            {t("Redeem Reward")}
          </h2>
          <p className="mt-1 t-grey montserrat-14">{t("ConfirmRedeem")}</p>
          <Button
            onClick={() => setRedeem(false)}
            className="border-btn montserrat"
            style={{
              width: "40%",
              borderRadius: "12px",
              fontWeight: "700",
              fontSize: "18px",
            }}
          >
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleConfirm}
            style={{
              fontWeight: "700",
              width: "40%",
              borderRadius: "12px",
              fontSize: "18px",
            }}
            className="ml-2 landing-btn montserrat"
          >
            {t("Confirm")}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default Address;

//   {/* CHECKOUT */}
//             <div className="mt-5">
//               <Button
//                 disabled={
//                   !isAbleToCheckout ||
//                   redeemed +
//                     userCart
//                       .filter(cart => cart.isSelected)
//                       .reduce((total, cartItem) => total + parseInt(cartItem.qty), 0) >
//                     3
//                 }
//                 className="landing-btn montserrat"
//                 onClick={() => setRedeem(true)}
//                 style={{fontSize: "18px"}}
//               >
//                 {t("Checkout")}
//               </Button>
//             </div>
//           </>
