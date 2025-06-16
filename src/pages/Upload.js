import { Button, Form, Modal, message, Carousel } from "antd";
import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import trash from "../assets/icons/camera (1) 1.png";
import info from "../assets/icons/Frame 2608150.png";
import uploadIcon from "../assets/icons/file-upload 1.png";
import BottomBar from "../components/BottomBar";

import onlineSample from "../assets/Group 22744.png";
import SuccessModal from "../components/SuccessModal";
import axiosClient from "../utils/axiosClient";
import backArrow from "../assets/icons/Combined Shape(1).png";
import cart from "../assets/icons/Vector.png";
import { useNavigate } from "react-router-dom";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { saveUser } from "../redux/slices/userSlice";

import physicalEnSample from "../assets/Group 38238(1).png";
import physicalZhSample from "../assets/Physical_zh.png";
import physicalMsSample from "../assets/Physical_ms.png";
import shopeeEnSample from "../assets/Shopee_en.png";
import shopeeZhSample from "../assets/Shopee_zh.png";
import shopeeMsSample from "../assets/Shopee_ms.png";
import lazadaEnSample from "../assets/Lazada_en.png";
import lazadaZhSample from "../assets/Lazada_zh.png";
import lazadaMsSample from "../assets/Lazada_ms.png";

const Upload = () => {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.user);
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [sample, setSample] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const uploadref = useRef();
  const unlimitedCampaignId = process.env.REACT_APP_CAMPAIGN_ID;
  const localtoken = localStorage.getItem("user-token");
  const [userCart, setUserCart] = useState([]);
  const [campaignId, setCampaignId] = useState("");
  const [rewardIds, setRewardIds] = useState([]);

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
          }
        } catch (error) {
          message.error(error.message);
        }
      };
      check();
    }
  }, []);

  const handleDisplayImage = e => {
    let render = new FileReader();

    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
      render.readAsDataURL(e.target.files[0]);
      render.onload = res => {
        setImageUrl(res.target.result);
      };
    }
  };

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        // if (user && user.registeredByRetailerId) {
        //   const campaignRes = await axiosClient.get(
        //     `/campaigns?retailerId=${user.registeredByRetailerId}&type=RECEIPT`
        //   );

        //   if (campaignRes.data && campaignRes.data[0]) {
        //     const campaign = campaignRes.data[0];
        //     const campaignId = campaign.id;

        //     const campaignValidRes = await axiosClient.get(`/campaigns/${campaignId}/validity`);

        //     if (campaignValidRes.data && campaignValidRes.data.data && campaignValidRes.data.data.isValid) {
        //       setCampaignId(campaignId);
        //       setRewardIds(campaign.rewardOptionIds || []);
        //     } else {
        //       const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
        //       if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
        //         setCampaignId(unlimitedCampaignId);
        //       }
        //     }
        //   } else {
        //     const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
        //     if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
        //       setCampaignId(unlimitedCampaignId);
        //     }
        //   }
        // } else {
        //   const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
        //   if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
        //     setCampaignId(unlimitedCampaignId);
        //   }
        // }

        const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
        if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
          setCampaignId(unlimitedCampaignId);
        }
      } catch (error) {
        console.log(error.message);
        message.error(error.message);
      }
    };
    fetchCampaigns();
  }, [user]);

  const uploadReceipt = async () => {
    const data = new FormData();
    if (imageFile) {
      data.append("image", imageFile);
    } else {
      message.error("Please upload receipt image!");
      return;
    }

    try {
      setLoading(true);
      const uploadImageResponse = await axiosClient.post(`/campaigns/${campaignId}/upload-image`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (uploadImageResponse.data.data.url && uploadImageResponse.data.data.key) {
        let entryData = {
          campaignId,
          type: "RECEIPT",
          selectedRewardIds: rewardIds,
          data: {
            imageData: {
              url: uploadImageResponse.data.data.url,
              key: uploadImageResponse.data.data.key
            }
          }
        };
        const entryResponse = await axiosClient.post(`campaigns/entries`, entryData, {
          headers: { "accept-version": "~2" }
        });
        if (entryResponse.data.id) {
          setLoading(false);
          setSuccess(true);
        }
      } else {
        setLoading(false);
        throw new Error("Error on uploading image.");
      }
    } catch (error) {
      setLoading(false);
      message.error(error.message);
      console.error(error);
    }
  };

  useEffect(() => {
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
  }, []);

  const currentLang = i18n.language;
  const langKey = ["bm", "cn"].includes(currentLang) ? currentLang : "en";

  const physicalSamples = { bm: physicalMsSample, cn: physicalZhSample, en: physicalEnSample };
  const shopeeSamples = { bm: shopeeMsSample, cn: shopeeZhSample, en: shopeeEnSample };
  const lazadaSamples = { bm: lazadaMsSample, cn: lazadaZhSample, en: lazadaEnSample };

  const imagePhysical = physicalSamples[langKey];
  const imageShopee = shopeeSamples[langKey];
  const imageLazada = lazadaSamples[langKey];

  return (
    <div id="upload-page" className="px-3" style={{ paddingBottom: "70px" }}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: "center" }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h3 className="bauhaus" style={{ fontSize: "27px" }}>
          {t("Upload Receipt")}
        </h3>
        <div className="pos-rel">
          <img src={cart} style={{ width: "24px" }} onClick={() => navigate("/cart")} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <div className="upload-receipt-input-file-box">
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt="receipt"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                height: "100%",
                width: "100%",
                objectFit: "cover"
              }}
            />
            <img
              src={trash}
              alt=""
              onClick={() => {
                setConfirm(true);
              }}
              style={{
                width: "42px",
                position: "absolute",
                zIndex: "99",
                right: "5%",
                top: "5%"
              }}
            />
          </>
        ) : (
          <div className="upload-receipt-input-file-grid">
            <div className="upload-receipt-input-file-textone">
              <img
                style={{ width: "32px" }}
                onClick={() => uploadref.current.click()}
                className="m-auto fit-contain cursor-pointer"
                src={uploadIcon}
              />
              <p className="t-white montserrat-14">{t("UploadPhoto")}</p>
            </div>
            <img
              style={{ width: "23px", height: "23px", right: "3%", top: "20%" }}
              onClick={() => setSample(true)}
              className="align-right pos-abs d-block info cursor-pointer"
              src={info}
              alt=""
            />
          </div>
        )}
        <input
          type="file"
          name="receiptImage"
          accept="image/jpeg, image/jpg, image/png"
          ref={uploadref}
          onChange={e => handleDisplayImage(e)}
          style={{ width: "0px", height: "0px", opacity: "0" }}
          required
        />
      </div>

      <Button
        style={{
          marginTop: "auto",
          fontSize: "18px",
          width: "100%"
        }}
        loading={loading}
        onClick={uploadReceipt}
        className="my-1 mt-3 form-submit-btn landing-btn montserrat"
        disabled={!imageFile}
      >
        {t("Submit")}
      </Button>

      <BottomBar page={"upload"} />
      <Modal
        open={sample}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        centered
        className="sample-modal"
        onCancel={() => setSample(false)}
      >
        <div className="carousel-container">
          <Carousel>
            <div className="mt-5">
              <h2 className="align-center montserrat" style={{ fontSize: "27px" }}>
                {t("Receipt Sample")}
              </h2>
              <p className="align-center montserrat-14">{t("Sample")}</p>
              <div style={{ overflowY: "scroll", maxHeight: "330px" }}>
                <img className="mt-2 full-width" src={imagePhysical} alt="" />
              </div>
            </div>
            <div className="mt-5">
              <h2 className="align-center montserrat" style={{ fontSize: "27px" }}>
                {t("Receipt Sample")}
              </h2>
              <p className="align-center montserrat-14">({t("Lazada Invoice")})</p>
              <div style={{ overflowY: "scroll", maxHeight: "330px" }}>
                <img src={imageLazada} className="mt-2 full-width fit-contain" alt="" />
              </div>
            </div>
            <div className="mt-5">
              <h2 className="align-center montserrat" style={{ fontSize: "27px" }}>
                {t("Receipt Sample")}
              </h2>
              <p className="align-center montserrat-14">({t("Shopee Invoice")})</p>
              <div style={{ overflowY: "scroll", maxHeight: "330px" }}>
                <img src={imageShopee} className="mt-2 full-width fit-contain" alt="" />
              </div>
            </div>
          </Carousel>
        </div>
      </Modal>
      <Modal
        open={confirm}
        cancelButtonProps={{ style: { display: "none" } }}
        okButtonProps={{ style: { display: "none" } }}
        centered
        closable={false}
        onCancel={() => setConfirm(false)}
      >
        <div className="align-center">
          <h2 className="mt-2 montserrat" style={{ fontSize: "20px" }}>
            {t("Sure?")}
          </h2>
          <p className="mt-1 t-grey montserrat-14">{t("DeleteSure")}</p>
          <Button
            onClick={() => setConfirm(false)}
            className="border-btn montserrat"
            style={{ width: "40%", borderRadius: "12px", fontWeight: "700", fontSize: "18px" }}
          >
            {t("Cancel")}
          </Button>
          <Button
            onClick={() => {
              setImageUrl(null);
              setImageFile(null);
              setConfirm(false);
            }}
            style={{ fontWeight: "700", width: "40%", borderRadius: "12px", fontSize: "18px" }}
            className="ml-2 landing-btn montserrat"
          >
            {t("Delete")}
          </Button>
        </div>
      </Modal>
      <SuccessModal success={success} setSuccess={setSuccess} message={t("SuccessUpload")} />
    </div>
  );
};

export default Upload;