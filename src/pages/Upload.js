import { Button, Form, Input, Carousel, Modal, message } from "antd";
import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import trash from "../assets/icons/camera (1) 1.png";
import info from "../assets/icons/Frame 2608150.png";
import uploadIcon from "../assets/icons/file-upload 1.png";
import BottomBar from "../components/BottomBar";
import physicalSample from "../assets/Group 38238(1).png";
import onlineSample from "../assets/Group 22744.png";
import SuccessModal from "../components/SuccessModal";
import axiosClient from "../utils/axiosClient";
import backArrow from "../assets/icons/Combined Shape(1).png";
import cart from "../assets/icons/Vector.png";
import { useNavigate } from "react-router-dom";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { checkInputFormat, isValidDate } from "../utils/misc/validation";
import { saveUser } from "../redux/slices/userSlice";

const Upload = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.user);
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  // const [date, setDate] = useState(null);
  const [sample, setSample] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  // const [isValid, setIsValid] = useState(null);
  // const [error, setError] = useState('');
  const uploadref = useRef();
  const unlimitedCampaignId = process.env.REACT_APP_CAMPAIGN_ID;
  const localtoken = localStorage.getItem("user-token");
  const [userCart, setUserCart] = useState([]);
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [dateError, setDateError] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [form] = Form.useForm();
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

            // console.log(res.data)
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

  const onValuesChange = async changedValues => {
    try {
      await form.validateFields({ validateOnly: true });
      setDisabled(false);
    } catch (errorInfo) {
      setDisabled(true);
    }
  };

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        // check this user got registeredByRetailerId
        if (user && user.registeredByRetailerId) {
          // got registeredByRetailerId
          // find campaign by retailerId and is RECEIPT type
          const campaignRes = await axiosClient.get(
            `/campaigns?retailerId=${user.registeredByRetailerId}&type=RECEIPT`
          );

          if (campaignRes.data && campaignRes.data[0]) {
            // if found campaign
            const campaign = campaignRes.data[0];
            const campaignId = campaign.id;

            // check user eligibility
            const campaignValidRes = await axiosClient.get(`/campaigns/${campaignId}/validity`);

            if (campaignValidRes.data && campaignValidRes.data.data && campaignValidRes.data.data.isValid) {
              // if is valid for this campaign
              setCampaignId(campaignId);
              setRewardIds(campaign.rewardOptionIds || []);
            } else {
              // user is not valid for this campaign
              const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
              if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
                setCampaignId(unlimitedCampaignId);
              }
            }
          } else {
            // if campaign is not found
            const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
            if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
              setCampaignId(unlimitedCampaignId);
            }
          }
        } else {
          // not from gmgpartner (no retailer id)
          const unlimitedValidity = await axiosClient.get(`/campaigns/${unlimitedCampaignId}/validity`);
          if (unlimitedValidity.data && unlimitedValidity.data && unlimitedValidity.data.data.isValid) {
            setCampaignId(unlimitedCampaignId);
          }
        }
      } catch (error) {
        console.log(error.message);
        message.error(error.message);
      }
    };
    fetchCampaigns();
  }, [user]);

  const uploadReceipt = async values => {
    const data = new FormData();
    if (imageFile) {
      data.append("image", imageFile);
    } else {
      message.error("Please upload receipt image!");
      return;
    }

    // Upload image
    try {
      setLoading(true);
      let date;
      if (day && month && year) {
        const formattedDate = `${year}-${month}-${day}`;
        const validDate = isValidDate(formattedDate);
        if (!validDate) {
          setDateError("You have entered an invalid date");
          setLoading(false);
          return;
        } else {
          setDateError("");
        }
        date = new Date(formattedDate);
      }
      const uploadImageResponse = await axiosClient.post(`/campaigns/${campaignId}/upload-image`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (uploadImageResponse.data.data.url && uploadImageResponse.data.data.key) {
        // Update entry data with image data
        let entryData = {
          campaignId,
          type: "RECEIPT",
          selectedRewardIds: rewardIds,
          // key: 'accept-version',
          // value: 2,
          data: {
            imageData: {
              url: uploadImageResponse.data.data.url,
              key: uploadImageResponse.data.data.key
            },
            receiptData: {
              amount: values.receiptAmount,
              date,
              invoiceNo: values.receiptNumber
            }
          }
        };
        // Create entry
        const entryResponse = await axiosClient.post(`campaigns/entries`, entryData, {
          headers: { "accept-version": "~2" }
        });
        if (entryResponse.data.id) {
          setLoading(false);
          // Set upload success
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
              {/* {error ? <span className="t-red">{error}</span> : null} */}
            </div>
            <img
              style={{ width: "23px", height: "23px", right: "3%", bottom: "5%" }}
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
      <Form form={form} onFinish={uploadReceipt} onChange={onValuesChange}>
        <h3 className="align-left montserrat" style={{ fontSize: "18px" }}>
          {t("Receipt Amount")}
        </h3>
        <Form.Item
          name="receiptAmount"
          rules={[
            {
              required: true,
              message: "Receipt amount is required"
            },
            {
              validator: (_, value) => {
                let regNumber = /^\d{0,8}(\.\d{0,2})?$/;
                if (!regNumber.test(value)) {
                  return Promise.reject(new Error("Invalid price format. Supported price format is 'XX.XX' OR 'XX'"));
                } else {
                  return Promise.resolve();
                }
              }
            }
          ]}
        >
          <Input
            type="number"
            style={{
              paddingTop: "8px",
              paddingBottom: "8px"
            }}
            className="mt-1 receipt-input"
            placeholder={t("EnterAmount")}
            // min={50}
            step={0.01}
          />
        </Form.Item>
        <h3 className="align-left montserrat" style={{ fontSize: "18px" }}>
          {t("Receipt Date")}
        </h3>
        <Form.Item
          name="receiptDate"
          style={{ justifyItems: "left" }}
          className="mt-1 mb-2"
          rules={[
            {
              required: true,
              message: "Receipt date is required"
            },
            {
              validator: () => {
                const test = form.getFieldValue();
                const { day, month, year } = test;
                if (day && month && year) {
                  return Promise.resolve();
                } else {
                  return Promise.reject(new Error("All date field need to be filled"));
                }
              }
            }
          ]}
        >
          <div className="d-flex align-items-center">
            <Form.Item name="day" noStyle>
              <Input
                type="number"
                required
                className="py-1"
                placeholder="DD"
                style={{ width: "20%", border: "2px solid grey" }}
                onChange={e => setDay(e.target.value)}
              />
            </Form.Item>
            <span style={{ margin: "0 5px" }}>/</span>
            <Form.Item name="month" noStyle>
              <Input
                type="number"
                required
                className="py-1"
                placeholder="MM"
                style={{ width: "20%", border: "2px solid grey" }}
                onChange={e => setMonth(e.target.value)}
              />
            </Form.Item>
            <span style={{ margin: "0 5px" }}>/</span>
            <Form.Item name="year" noStyle>
              <Input
                type="number"
                required
                className="py-1"
                placeholder="YYYY"
                style={{ width: "20%", border: "2px solid grey" }}
                onChange={e => setYear(e.target.value)}
              />
            </Form.Item>
            <span style={{ marginLeft: "5px" }} className="t-red">
              *
            </span>
          </div>
        </Form.Item>
        <span className="align-left remove-extra t-red">{dateError}</span>
        <h3 className="align-left montserrat " style={{ fontSize: "18px" }}>
          {t("Receipt Number")}
        </h3>
        <Form.Item
          name="receiptNumber"
          rules={[
            {
              required: true,
              message: "Receipt number is required"
            }
          ]}
        >
          <Input
            style={{
              paddingTop: "8px",
              paddingBottom: "8px"
            }}
            className="mt-1 receipt-input"
            placeholder={t("EnterNumber")}
          />
        </Form.Item>

        <Button
          style={{
            marginTop: "auto",
            fontSize: "18px",
            width: "100%"
          }}
          loading={loading}
          htmlType="submit"
          className="my-1 mt-3 form-submit-btn landing-btn montserrat"
          disabled={disabled}
        >
          {t("Submit")}
        </Button>
      </Form>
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
          <Carousel
          // autoplay
          >
            <div className="mt-5">
              <h2 className="align-center montserrat" style={{ fontSize: "27px" }}>
                {t("Receipt Sample")}
              </h2>
              <p className="align-center montserrat-14">{t("Sample")}</p>
              <img className="mt-2 full-width" src={physicalSample} alt="" />
            </div>
            <div className="mt-5">
              <h2 className="align-center montserrat" style={{ fontSize: "27px" }}>
                {t("Receipt Sample")}
              </h2>
              <p className="align-center montserrat-14">{t("ESample")}</p>
              <img src={onlineSample} style={{ maxHeight: "330px" }} className="mt-2 full-width fit-contain" alt="" />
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
