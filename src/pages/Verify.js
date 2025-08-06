import { Button, Modal, Spin, message } from "antd";
import verifyImg from '../assets/Group 1(1).png';
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import axiosClient from "../utils/axiosClient";
import { useDispatch } from "react-redux";
import { saveToken } from "../redux/slices/userSlice";
import successImg from '../assets/icons/Group 38257.png';
import SuccessModal from "../components/SuccessModal";
import failImg from '../assets/icons/Group 38257(1).png';
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

const containerStyle = {
  textAlign: "center",
  margin: "auto",
  justifyContent: "center",
  marginBottom: "5%",
};

const Verify = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [timer, setTimer] = useState(60);
  const [otp, setOtp] = useState("");
  const [resendModal, setResendModal] = useState(false);
  const [color, setColor] = useState('#9c9c9c');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fail, setFail] = useState(false)
  const queryString = location.search;
  const [registerParams, setRegisterParams] = useState(null)

  const inputStyle = {
    border: "none",
    borderBottom: "2px solid", // Change the color as desired
    borderRadius: 0,
    width: "2.5rem",
    height: "3rem",
    textAlign: "center",
    backgroundColor: "transparent",
    boxShadow: "none",
    outline: "none",
    color: "black",
    background: "transparent",
    fontSize: "20px",
    fontWeight: "bold",
    borderBottom: `4px solid ${color}`,
  };

  useEffect(() => {
    if(!location.state?.phone){
      navigate('/landing')
    }
  }, [])

  useEffect(() => {
    if (timer > 0) {
      setTimeout(() => {
        setTimer(timer - 1)
      }, 1000);
    }
  }, [timer])

  const verifyUser = async () => {
    setLoading(true)
    try {
      const data = {
        phone: location.state?.phone,
        // identity: location.state?.identity,
        otp,
      }
      const IDENTITY = location.state?.identity;
      const res = await axiosClient.post("/auth/verify-token", {
        token: otp,
        tokenAction: IDENTITY,
        tokenType: "PHONE",
        recipient: location.state?.phone,
        degenerate: IDENTITY === "REGISTER" ? false : true,
      }, {
        headers: {'auth-version': '~4'}
      });
      // const res = await axiosClient.post('/auth/login-otp', data);
      if (res) {
        setLoading(false)
        setSuccess(true)
        if (IDENTITY === 'REGISTER') {
          setRegisterParams({ ...location.state, ...data, referralCode: location.state?.referralCode, utm_term: location.state?.utm_term, utm_medium: location.state?.utm_medium, utm_source: location.state?.utm_source, utm_content: location.state?.utm_content, utm_campaign: location.state?.utm_campaign, identity: location.state?.identity, queryString: queryString })
        } else {
          // navigate('/home')
          dispatch(saveToken(res.data.token))
        }
      }
    } catch (error) {
      setLoading(false)
      setFail(true)
    }
  }

  const resendOtp = async () => {
    if (timer !== 0) {
      return;
    }
    setOtp("");

    try {
      const IDENTITY = location.state?.identity;

      const res = await axiosClient.post("/auth/token", {
        recipient: location?.state.phone,
        tokenAction: IDENTITY,
        tokenType: "PHONE",
      });

      if (res) {
        setResendModal(true)
        setTimer(60);
      }
    } catch (error) {
      message.error(error?.response.data.message || "Error");
    }
  };

  return (
    <div className="px-2">
      <h3 className='bauhaus mt-5' style={{fontSize: "27px"}}>{t('OTP Verification')}</h3>
      <img src={verifyImg} className='mt-5 fit-contain' style={{width: "234px", height: "234px"}} alt="" />
      <p className='px-3 small-t align-center mt-3 montserrat' style={{fontSize: "16px"}}>{t('Please enter the verification code that was sent to')} <span className="font-weight-bold">{location.state?.phone}</span>.</p>
      <WhatsAppHotline />

      <div className="login-input-container mt-5">
        <OtpInput
          value={otp}
          numInputs={4}
          onChange={(e) => {
            setOtp(e);
            setColor("#fe5000");
          }}
          isInputNum={true}
          separator={<span> &nbsp;&nbsp;&nbsp;&nbsp; </span>}
          containerStyle={containerStyle}
          inputStyle={inputStyle}
        />
      </div>
      <p className="t-red mt-5 mb-3 pb-2 montserrat" onClick={resendOtp} style={{ marginBottom: '-20px', fontSize: "16px" }}>{timer === 0 ? `${t("Resend Code")}` : `${t('Resend Code in')} ${timer}`}</p>
      {loading ? <Spin /> : <Button htmlType="submit" onClick={verifyUser} className='landing-btn mt-1 montserrat' style={{ marginTop: '0', fontSize: "18px" }} disabled={otp.length !== 4}>{t('Verify')}</Button>}
      <Modal
        open={resendModal}
        okButtonProps={{ style: { display: 'none' } }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={successImg} className="pos-abs d-block" style={{ top: '-32%', left: '40%' }} alt="" />
          <h2 style={{ fontSize: '24px' }} className="mb-1 montserrat">{t("Success")}!</h2>
          <p className="montserrat-14" >New one-time PIN sent.</p>
          <p className="montserrat-14">Please check your phone for the code.</p>
          <Button onClick={() => {
            setResendModal(false);
          }} className='landing-btn montserrat' style={{fontSize: "18px"}}>
            {t('Done')}
          </Button>
        </div>
      </Modal>
      <Modal
        open={fail}
        okButtonProps={{ style: { display: 'none' } }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={failImg} className="pos-abs d-block" style={{ top: '-32%', left: '40%' }} alt="" />
          <h2 style={{ fontSize: '24px' }} className="mb-1 montserrat">{t("Unsuccessful")}</h2>
          <p className="montserrat-14">{t('It seems like the one-time PIN you entered is incorrect. Please try again with the correct code.')}</p>
          <Button onClick={() => setFail(false)} className='landing-btn montserrat' style={{fontSize: "18px"}}>
            {t("Done")}
          </Button>
        </div>
      </Modal>
      <SuccessModal success={success} setSuccess={setSuccess} message={t('Your number has been verified!')} registerParams={registerParams} />
    </div>
  )
}

export default Verify;