import { Form, Input, Button, Checkbox } from "antd";
import registerImg from "../assets/Group 1(1).png";
import { useState } from "react";
import SuccessModal from "../components/SuccessModal";
import UnsuccessModal from "../components/UnsuccessfulModal";
import { checkInputFormat, isValidDate } from "../utils/misc/validation";
import axiosClient from "../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";
import tnc from "../assets/goodmorningTnc.pdf";
import pdpa from "../assets/GoodMorning CRM_ Privacy Policy Template_V1_ 11012024 (Approved).pdf";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";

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
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [dateError, setDateError] = useState('');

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
      let date
      if (day && month && year) {
        const formattedDate = `${year}-${month}-${day}`;
        const validDate = isValidDate(formattedDate)
        if (!validDate) {
          setDateError('You have entered an invalid date')
          setLoading(false)
          return;
        } else {
          setDateError('')
        }
        date = new Date(formattedDate);
      }
      const register = {
        name: values.name,
        phone: location.state?.phone,
        email: values && values.email ? values.email.toLowerCase().trim() : null,
        companyId: process.env.REACT_APP_COMPANY_ID,
        otp: location.state?.otp,
        referralCode: location.state?.referralCode,
        registeredByRetailerId: location.state?.registeredByRetailerId
      };
      //console.log(register)
      const res = await axiosClient.post("/auth/register-otp", register);
      if (res) {
        localStorage.setItem("user-token", res.data.token);
        const profileUpdate = {
          name: values.name,
          email: values && values.email ? values.email.toLowerCase().trim() : null,
          phone: location.state?.phone,
          dob: date
        };
        await axiosClient.post("/profile/update", {
          values: profileUpdate,
          configNoti: null
        });
        setSuccess(true);
      }
    } catch (err) {
      setUnsuccess(true);
      setLoading(false);
      console.log(err);
      setError(err.response.data.message);
    }
  };

  return (
    <div id="register-page" className="px-2">
      <h3 className="bauhaus mt-5">{t("Registration")}</h3>
      <img src={registerImg} className="mt-5 half-width fit-contain" alt="" />
      <p className="mt-3 ">{t("CompleteForm")}</p>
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
          style={{ justifyItems: 'left' }}
          className='mt-1 mb-2'>
          <div className="d-flex align-items-center">
            <Input
              type="number"
              required
              className='py-1'
              placeholder='DD'
              style={{ width: '20%', border: '2px solid grey' }}
              onChange={(e) => setDay(e.target.value)}
            />
            <span style={{ margin: '0 5px' }}>/</span>
            <Input
              type="number"
              required
              className='py-1'
              placeholder='MM'
              style={{ width: '20%', border: '2px solid grey' }}
              onChange={(e) => setMonth(e.target.value)}
            />
            <span style={{ margin: '0 5px' }}>/</span>
            <Input
              type="number"
              required
              className='py-1'
              placeholder='YYYY'
              style={{ width: '20%', border: '2px solid grey' }}
              onChange={(e) => setYear(e.target.value)}
            />
            <span style={{ marginLeft: '5px' }} className="t-red">*</span>
          </div>
          {/* <DatePicker
            placeholder={t('Date of Birth')}
            disabledDate={(current) => current.isAfter(moment())}
          /> */}
        </Form.Item>
        <p className="align-left remove-extra t-red">{dateError}</p>
        <Form.Item name="email" rules={[{ validator }]} className="mt-1">
          <Input className="py-1" placeholder={t("Email")} style={{ width: "100%", border: "2px solid grey" }} />
        </Form.Item>
        <div className="d-flex justify-content-between">
          <Checkbox required />
          <p style={{ marginLeft: "10px", lineHeight: "16px" }} className="align-left">
            {t("I Agree")}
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
          <span style={{ marginLeft: "10px", lineHeight: "16px" }} className="align-left">
            {t("I Authorize")}
          </span>
        </div>
        <Form.Item>
          <Button
            htmlType="submit"
            loading={loading}
            disabled={disabled}
            style={{ width: "100%" }}
            className="mt-5 landing-btn"
          >
            {t("Submit")}
          </Button>
        </Form.Item>
      </Form>
      <p>
        {t("HaveAccount")}
        <span className="t-orange" onClick={() => navigate("/login")}>
          {t("Login Here")}
        </span>
      </p>
      <SuccessModal success={success} setSuccess={setSuccess} message={t("SuccessRegister")} />
      <UnsuccessModal unsuccess={unsuccess} setUnsuccess={setUnsuccess} />
    </div>
  );
};

export default Register;
