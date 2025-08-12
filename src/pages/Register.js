import { Form, Input, Button, Checkbox, Modal } from "antd";
import registerImg from "../assets/Group 1(1).png";
import failImg from "../assets/icons/Group 38257(1).png";
import { useEffect, useState } from "react";
import SuccessModal from "../components/SuccessModal";
import UnsuccessModal from "../components/UnsuccessfulModal";
import { checkInputFormat, isValidDate } from "../utils/misc/validation";
import axiosClient from "../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";
import tnc from "../assets/goodmorningTnc.pdf";
import pdpa from "../assets/GoodMorning CRM_ Privacy Policy Template_V1_ 11012024 (Approved).pdf";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { saveReferrer } from "../redux/slices/userSlice";
import { isAtLeast18YearsOld } from "../utils/ageHelper";

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [unsuccess, setUnsuccess] = useState(false);
  const [error, setError] = useState("");
  const [inputFilled, setInputFilled] = useState(false);
  const { t } = useTranslation();
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [dateError, setDateError] = useState("");
  const [dobError, setDobError] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const retailerId = searchParams.get("retailerId");
  const { referrer } = useSelector(state => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    let path = "/landing";
    if (retailerId) path += `?retailerId=${retailerId}`;
    if (!location.state || !location.state.phone || !location.state.otp) {
      navigate(path);
    }
  }, []);

  useEffect(() => {
    if (!referrer && retailerId) {
      (async () => {
        try {
          const res = await axiosClient.get("public/retailers?id=" + retailerId);
          if (res) {
            console.log("getRefferer");
            const val = res?.data[0]?.name;
            dispatch(saveReferrer(val));
          }
        } catch (error) {
          alert("Failed to Identify Event Referrer");
          console.error("Failed to Identify Event Referrer");
        }
      })();
    }
  }, []);

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      setDisabled(false);
    }
  };


  const handleSubmit = async values => {
    setLoading(true);
    try {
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
        
        if (!isAtLeast18YearsOld(date)) {
          setDobError(true);
          setLoading(false);
          return;
        }
      }
      
      const register = {
        name: values.name,
        phone: location.state?.phone,
        email: values && values.email ? values.email.toLowerCase().trim() : null,
        companyId: process.env.REACT_APP_COMPANY_ID,
        otp: location.state?.otp,
        referralCode: location.state?.referralCode,
        utm_term: location.state?.utm_term,
        utm_medium: location.state?.utm_medium,
        utm_source: location.state?.utm_source,
        utm_content: location.state?.utm_content,
        utm_campaign: location.state?.utm_campaign,
        registeredByRetailerId: location.state?.registeredByRetailerId,
        dob: date
      };
      console.log(register);
      const res = await axiosClient.post("/auth/register-otp", register, { headers: {'auth-version': '~4'} });
      if (res) {
        localStorage.setItem("user-token", res.data.token);
        // const profileUpdate = {
        //   name: values.name,
        //   email: values && values.email ? values.email.toLowerCase().trim() : null,
        //   phone: location.state?.phone,
        //   dob: date
        // };
        // await axiosClient.post("/profile/update", {
        //   values: profileUpdate,
        //   configNoti: null
        // });
        setSuccess(true);
      }
    } catch (err) {
      setUnsuccess(err.response?.data?.message || error.message);
      setLoading(false);
      console.log(err);
      setError(err.response.data.message);
    }
  };

  return (
    <div id="register-page" className="px-2 mb-2" style={{ overflow: "auto" }}>
      <h3 className="bauhaus mt-5" style={{ fontSize: "27px" }}>
        {t("Registration")}
      </h3>
      <img src={registerImg} className="mt-5 fit-contain" style={{ width: "234px", height: "234px" }} alt="" />
      <p className="mt-3 montserrat" style={{ fontSize: "16px" }}>
        {t("CompleteForm")}
      </p>
      <WhatsAppHotline />
      <Form onFinish={handleSubmit}>
        <Form.Item
          name="name"
          rules={[
            { validator },
            {
              required: true,
              message: "Full name is required"
            }
          ]}
          className="mt-2 mb-2"
        >
          <Input
            onChange={() => setInputFilled(true)}
            placeholder={t("Full Name")}
            type="text"
            style={{ border: "2px solid grey" }}
            className="py-1"
            required
          />
          {!inputFilled ? <span className="placeholder"></span> : null}
        </Form.Item>
        <Form.Item
          name="dob"
          // rules={[
          //   {
          //     required: true,
          //     message: "Date of birth is required"
          //   }
          // ]}
          style={{ justifyItems: "left", marginBottom: "0" }}
          className="mt-1"
        >
          <div className="d-flex align-items-center">
            <Input
              type="number"
              required
              className="py-1"
              placeholder="DD"
              style={{ width: "20%", border: "2px solid grey" }}
              onChange={e => setDay(e?.target?.value.length === 1 ? "0" + e?.target?.value : e?.target?.value)}
            />
            <span style={{ margin: "0 5px" }}>/</span>
            <Input
              type="number"
              required
              className="py-1"
              placeholder="MM"
              style={{ width: "20%", border: "2px solid grey" }}
              onChange={e => setMonth(e?.target?.value.length === 1 ? "0" + e?.target?.value : e?.target?.value)}
            />
            <span style={{ margin: "0 5px" }}>/</span>
            <Input
              type="number"
              required
              className="py-1"
              placeholder="YYYY"
              style={{ width: "20%", border: "2px solid grey" }}
              onChange={e => setYear(e?.target?.value)}
            />
            <span style={{ marginLeft: "5px", position: "relative" }} className="t-red">
              *
            </span>
          </div>
          <span className="align-left remove-extra t-red">{dateError}</span>
        </Form.Item>
        <Form.Item name="email" rules={[{ validator }]} className="mt-2">
          <Input className="py-1" placeholder={t("Email")} style={{ width: "100%", border: "2px solid grey" }} />
        </Form.Item>
        {referrer && <p className="montserrat-14 mb-2">Referrer: {referrer}</p>}
        <div className="d-flex justify-content-between">
          <Checkbox required />
          <p style={{ marginLeft: "10px", lineHeight: "16px" }} className="align-left montserrat-14">
            {t("I Agree")}{" "}
            <a href={tnc} className="t-orange t-underline" target="_blank" rel="noreferrer">
              {t("Terms & Conditions")}
            </a>{" "}
            {t("and the")}{" "}
            <a href={pdpa} className="t-orange t-underline" target="_blank" rel="noreferrer">
              {t("Privacy Policy")}
            </a>
            .
          </p>
        </div>
        <div className="d-flex justify-content-between mt-1">
          <Checkbox required />
          <span style={{ marginLeft: "10px", lineHeight: "16px" }} className="align-left montserrat-14">
            {t("I Authorize")}
          </span>
        </div>
        <Form.Item>
          <Button
            htmlType="submit"
            loading={loading}
            disabled={disabled}
            style={{ width: "100%", fontSize: "18px" }}
            className="landing-btn montserrat"
          >
            {t("Submit")}
          </Button>
          <p className="montserrat-14 mt-1">
            {t("HaveAccount")}
            <span className="t-orange" onClick={() => navigate("/login")}>
              {t("Login Here")}
            </span>
          </p>
        </Form.Item>
      </Form>
      <SuccessModal success={success} setSuccess={setSuccess} message={t("SuccessRegister")} />
      <UnsuccessModal unsuccess={unsuccess} setUnsuccess={setUnsuccess} />
      
      <Modal 
        open={dobError} 
        okButtonProps={{ style: { display: "none" } }} 
        cancelButtonProps={{ style: { display: "none" } }} 
        closable={false} 
        centered 
      > 
        <div className="align-center pos-rel pt-2"> 
          <img src={failImg} className="pos-abs d-block" style={{ top: "-32%", left: "40%" }} alt="" /> 
          <h2 style={{ fontSize: "24px" }} className="mb-1 montserrat"> 
            {t("Invalid Date of Birth")} 
          </h2> 
          <p className="montserrat-14">{t("DOB Error")}</p> 
          <Button onClick={() => setDobError(false)} className="landing-btn montserrat" style={{ fontSize: "18px" }}> 
            {t("Back")} 
          </Button> 
        </div> 
      </Modal>
    </div>
  );
};

export default Register;