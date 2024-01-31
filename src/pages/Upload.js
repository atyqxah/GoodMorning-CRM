import { Button, Form, Input, DatePicker, Carousel, Modal, message } from "antd";
import { useEffect, useRef } from "react";
import { useState } from "react";
import trash from '../assets/icons/camera (1) 1.png';
import info from '../assets/icons/Frame 2608150.png';
import uploadIcon from '../assets/icons/file-upload 1.png';
import BottomBar from '../components/BottomBar';
import physicalSample from '../assets/Group 38238(1).png'
import onlineSample from '../assets/Group 22744.png'
import SuccessModal from "../components/SuccessModal";
import axiosClient from "../utils/axiosClient";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png'
import { useNavigate } from "react-router-dom";
import helpline from '../assets/icons/Group 38240.png';

const Upload = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [date, setDate] = useState(null);
  const [sample, setSample] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(null);
  const [error, setError] = useState('');
  const [campaignId, setCampaignId] = useState(null)
  const [rewards, setRewards] = useState([])
  const uploadref = useRef();
  const doublePointsCampaignId =
    'd79ffd4f-cde4-427d-b454-9a8426c2eab9';
  const unlimitedCampaignId = process.env.REACT_APP_CAMPAIGN_ID;
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  const handleDisplayImage = (e) => {
    let render = new FileReader();

    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
      render.readAsDataURL(e.target.files[0]);
      render.onload = (res) => {
        setImageUrl(res.target.result);
      };
    }
  };

  const onChangeDate = (date, dateString) => {
    setDate(dateString);
  };

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await axiosClient.get(
          `/campaigns/${doublePointsCampaignId}/validity`
        );
        if (res) {
          const campaignRes = res.data.data.campaign
          console.log('double points validity', res.data.data)
          setIsValid(res.data.data.isValid)
          setCampaignId(campaignRes.id)
          if (campaignRes.rewardId && campaignRes.rewardOptionIds && isValid) {
            setRewards([campaignRes.rewardId, campaignRes.rewardOptionIds[0]])
          }
        }
      } catch (error) {
        console.log(error.message)
        // message.error(error.message);
      }
    }
    fetchCampaigns()
  }, [])

  const uploadReceipt = async (values) => {
    const data = new FormData();
    data.append("image", imageFile);

    // Upload image
    try {
      setLoading(true)
      const uploadImageResponse = await axiosClient.post(
        `/campaigns/${isValid ? doublePointsCampaignId : unlimitedCampaignId}/upload-image`, data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (
        uploadImageResponse.data.data.url &&
        uploadImageResponse.data.data.key
      ) {
        // Update entry data with image data
        let entryData = {
          campaignId: isValid ? doublePointsCampaignId : unlimitedCampaignId, type: "RECEIPT",
          selectedRewardIds: isValid ? ['27f9cbf9-3648-411a-970c-a4d4bf0fd9aa', '0b9e9cdc-4945-441b-8e9d-ecfcbfb7f9e8'] : [],
          // key: 'accept-version',
          // value: 2,
          data: {
            imageData: {
              url: uploadImageResponse.data.data.url,
              key: uploadImageResponse.data.data.key,
            },
            receiptData: {
              amount: values.receiptAmount,
              date,
              invoiceNo: values.receiptNumber
            }
          },
        };
        console.log(entryData)
        // Create entry
        const entryResponse = await axiosClient.post(
          `campaigns/entries`,
          entryData,
          {
            headers: { 'accept-version': '~2' },
          }
        );
        if (entryResponse.data.id) {
          setLoading(false)
          console.log(entryResponse.data)
          // Set upload success
          setSuccess(true);
        }
      } else {
        setLoading(false)
        throw new Error("Error on uploading image.");
      }
    } catch (error) {
      setLoading(false)
      message.error(error.message)
      console.error(error)
    }
  }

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

  return (
    <div id="upload-page" className="px-3" style={{ paddingBottom: '70px' }}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        < img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h3 className="bauhaus">Upload Receipt</h3>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div >
      <div className="fixed-whatsapp" style={{ top: '35%' }}>
        <a href="https://wa.me/+60132687861" target="_blank">
          <img
            src={helpline}
            alt="whatsapp"
            style={{ objectFit: "contain", height: "4rem" }}
          />
        </a>
      </div>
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
                objectFit: "cover",
              }}
            />
            <img
              src={trash}
              alt=""
              onClick={() => { setConfirm(true) }}
              style={{
                width: '42px',
                position: "absolute",
                zIndex: "99",
                right: "5%",
                top: "5%",
              }}
            />
          </>
        ) : (
          <div className="upload-receipt-input-file-grid">
            <div className="upload-receipt-input-file-textone">
              <img
                style={{ width: '32px' }}
                onClick={() => uploadref.current.click()}
                className="m-auto fit-contain cursor-pointer"
                src={uploadIcon}
              />
              <p className="t-white">Upload a photo of your receipt</p>
              {error ? <span className="t-red">{error}</span> : null}
            </div>
            <img
              style={{ width: '26px', right: '3%', bottom: '5%' }}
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
          accept="image/*"
          ref={uploadref}
          onChange={(e) => handleDisplayImage(e)}
          style={{ width: "0px", height: "0px", opacity: "0" }}
          required
        />
      </div>
      {isValid ? <p className="no-wrap align-center small-t mb-1">NOTE: This submission is entitled to 2X Points</p>
        : null}
      <Form onFinish={uploadReceipt}>
        <h3 className="align-left">Receipt Amount</h3>
        <Form.Item
          name="receiptAmount"
          rules={[
            {
              required: true,
              message: "Receipt amount is required",
            },
            {
              validator: (_, value) => {
                let regNumber = /^\d{0,8}(\.\d{0,2})?$/;
                if (!regNumber.test(value)) {
                  return Promise.reject(
                    new Error(
                      "Invalid price format. Supported price format is 'XX.XX' OR 'XX'"
                    )
                  );
                } else {
                  return Promise.resolve();
                }
              },
            },
          ]}
        >
          <Input
            type="number"
            style={{
              paddingTop: "8px",
              paddingBottom: "8px",
            }}
            className="mt-1 receipt-input"
            placeholder="Enter the amount"
            // min={50}
            step={0.01}
          />
        </Form.Item>
        <h3 className="align-left">Receipt Date</h3>
        <Form.Item
          name="receiptDate"
          rules={[
            {
              required: true,
              message: "Receipt date is required",
            },
          ]}
        >
          <DatePicker
            onChange={onChangeDate}
            className="mt-1 full-width receipt-date receipt-input"
            placeholder="DD/MM/YYYY"
          // size="large"
          />
        </Form.Item>
        <h3 className="align-left">Receipt Number</h3>
        <Form.Item
          name="receiptNumber"
          rules={[
            {
              required: true,
              message: "Receipt number is required",
            },
          ]}
        >
          <Input
            style={{
              paddingTop: "8px",
              paddingBottom: "8px",
            }}
            className="mt-1 receipt-input"
            placeholder="Enter receipt number"
          />
        </Form.Item>

        <Button
          style={{
            marginTop: "auto",
          }}
          loading={loading}
          htmlType="submit"
          className='my-1 mt-3 form-submit-btn landing-btn'
        >
          Submit
        </Button>
      </Form>
      <BottomBar page={'upload'} />
      <Modal
        open={sample}
        cancelButtonProps={{ style: { display: 'none' } }}
        okButtonProps={{ style: { display: 'none' } }}
        centered
        className="sample-modal"
        onCancel={() => setSample(false)}
      >
        <div className="carousel-container">
          <Carousel
          // autoplay
          >
            <div className="mt-5">
              <h2 className="align-center">Receipt Sample</h2>
              <p className="align-center">Sample of physical receipt:</p>
              <img className="mt-2 full-width" src={physicalSample} alt="" />
            </div>
            <div className="mt-5">
              <h2 className="align-center">Receipt Sample</h2>
              <p className="align-center">Sample of e-commerce receipt:</p>
              <img src={onlineSample} style={{ maxHeight: '330px' }} className="mt-2 full-width fit-contain" alt="" />
            </div>
          </Carousel>
        </div>
      </Modal >
      <Modal
        open={confirm}
        cancelButtonProps={{ style: { display: 'none' } }}
        okButtonProps={{ style: { display: 'none' } }}
        centered
        closable={false}
        onCancel={() => setConfirm(false)}
      >
        <div className="align-center">
          <h2 className="mt-2">Are you sure?</h2>
          <p className="mt-1 t-grey">Are you sure you want to delete this item?</p>
          <Button onClick={() => setConfirm(false)} className="border-btn" style={{ width: '40%', borderRadius: '12px', fontWeight: '700' }}>Cancel</Button>
          <Button onClick={() => {
            setImageUrl(null);
            setConfirm(false)
          }}
            style={{ fontWeight: '700', width: '40%', borderRadius: '12px' }} className="ml-2 landing-btn">
            Delete
          </Button>
        </div>
      </Modal>
      <SuccessModal success={success} setSuccess={setSuccess} message={'Your receipt has been successfully uploaded and will be validated within 3 working days.'} />
    </div >
  )
}

export default Upload;