import { Button, Form, Input, message } from "antd";
import axiosClient from "../utils/axiosClient";
import { useEffect, useState } from "react";
import { checkInputFormat, isValidDate } from "../utils/misc/validation";
import BottomBar from "../components/BottomBar";
import SuccessModal from "../components/SuccessModal";
import backArrow from "../assets/icons/Combined Shape(1).png";
import cart from "../assets/icons/Vector.png";
import { useNavigate } from "react-router-dom";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import { isAtLeast18YearsOld } from "../utils/ageHelper";

const ProfileDetails = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const initialDate = userData?.dob ? userData.dob : null;
  const localtoken = localStorage.getItem("user-token");
  const [userCart, setUserCart] = useState([]);
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [dateError, setDateError] = useState("");

  useEffect(() => {
    if (!localtoken) navigate("/landing");
  }, []);

  const validator = async (rule, value) => {
    const { result, message } = checkInputFormat({ [rule.field]: value });
    if (!result) {
      // setDisabled(true);
      return Promise.reject(new Error(message));
    } else {
      // setDisabled(false);
    }
  };

  useEffect(() => {
    // dispatch(checkUserSession({token: localtoken}));
    const checkUserInfo = async () => {
      try {
        const res = await axiosClient.get("/users/details");
        setUserData(res.data.data.personalInfo);
        // console.log(res);
      } catch (error) {
        setError(error.res.data.error);
        console.log("error", error);
      }
    };
    checkUserInfo();
  }, []);

  useEffect(() => {
    if (userData) {
      if (userData.dob) {
        const dateSplit = userData.dob.split("T")[0].split("-").reverse().join("/");
        setDay(dateSplit.split("/")[0]);
        setMonth(dateSplit.split("/")[1]);
        setYear(dateSplit.split("/")[2]);
      }
      form.setFieldsValue({
        name: userData?.name,
        email: userData?.email,
        phone: userData?.phone
        // dob: userData.dob ? userData.dob : 'DD/MM/YYYY',
        // console.log(dob)
      });
    }
  }, [userData]);

  const onFinish = async values => {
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
          setDateError("You must be at least 18 years old");
          setLoading(false);
          return;
        }
      }
      const res = await axiosClient.post("/profile/update", { values: { ...values, dob: date } });
      if (res) {
        setLoading(false);
        setSuccess(true);
      }
    } catch (err) {
      setLoading(false);
      console.log("error", err);
    }
    // dispatch(editUserDetails(values));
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

  // console.log(day, month, year)

  return (
    <div className="mx-4">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: "center" }}>
        <img onClick={() => navigate(-1)} src={backArrow} className="fit-contain" alt="" />
        <h3 className="bauhaus" style={{ fontSize: "27px" }}>
          {t("Personal Details")}
        </h3>
        <div className="pos-rel">
          <img src={cart} style={{ width: "24px" }} onClick={() => navigate("/cart")} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <Form
        // initialValues={{dob: date}}
        form={form}
        layout="vertical"
        name="register"
        onFinish={onFinish}
        autoComplete="off"
        style={{ marginTop: "24px", marginBottom: "74px", overflow: "auto" }}
      >
        <div className="mt-2">
          <Form.Item
            name="name"
            label={
              <label className="form-item-label montserrat" style={{ fontSize: "16px" }}>
                {t("Full Name")}
              </label>
            }
            rules={[
              {
                required: true,
                message: "Please input your name!"
              },
              {
                validator
              }
            ]}
          >
            <Input
              className="receipt-input montserrat-14"
              type="text"
              placeholder={t("Full Name")}
              style={{ fontWeight: "500" }}
            />
          </Form.Item>
          <Form.Item
            name="email"
            label={
              <label className="form-item-label montserrat" style={{ fontSize: "16px" }}>
                {t("Email Address")}
              </label>
            }
            rules={[
              {
                required: true,
                message: "Please input your email!"
              },
              {
                validator
              }
            ]}
            style={{ color: "red" }}
          >
            <Input
              className="receipt-input montserrat-14"
              type="email"
              placeholder={t("Email")}
              style={{ fontWeight: "500" }}
            />
          </Form.Item>
          <Form.Item
            label={
              <label className="form-item-label montserrat" style={{ fontSize: "16px" }}>
                {t("Phone Number")}
              </label>
            }
            style={{ color: "red" }}
          >
            <Input
              className="phonenumber receipt-input montserrat-14"
              type="email"
              placeholder={userData?.phone}
              style={{ fontWeight: "500" }}
              disabled
            />
          </Form.Item>
          <Form.Item
            style={{ justifyItems: "left" }}
            label={
              <label className="form-item-label montserrat" style={{ fontSize: "16px" }}>
                {t("Date of Birth")}
              </label>
            }
          >
            <div className="d-flex align-items-center">
              <Input
                type="number"
                required
                className="py-1 montserrat-14"
                placeholder="DD"
                value={day}
                style={{ width: "20%", border: "2px solid grey", fontWeight: "300" }}
                onChange={e => setDay(e.target.value)}
                disabled
              />
              <span style={{ margin: "0 5px" }}>/</span>
              <Input
                type="number"
                required
                className="py-1 montserrat-14"
                placeholder="MM"
                value={month}
                style={{ width: "20%", border: "2px solid grey", fontWeight: "300" }}
                onChange={e => setMonth(e.target.value)}
                disabled
              />
              <span style={{ margin: "0 5px" }}>/</span>
              <Input
                type="number"
                required
                className="py-1 montserrat-14"
                placeholder="YYYY"
                value={year}
                style={{ width: "20%", border: "2px solid grey", fontWeight: "300" }}
                onChange={e => setYear(e.target.value)}
                disabled
              />
            </div>

            <span className="align-left remove-extra t-red" style={{ minHeight: "24px" }}>
              {dateError}
            </span>
          </Form.Item>
        </div>
        <Form.Item>
          <Button
            loading={loading}
            htmlType="submit"
            className="landing-btn montserrat"
            style={{ marginTop: "10px", width: "100%", fontSize: "18px" }}
          >
            {t("Save")}
          </Button>
        </Form.Item>
      </Form>
      <SuccessModal success={success} setSuccess={setSuccess} message={t("DetailsUpdate")} />
      <BottomBar page={"profile"} />
    </div>
  );
};

export default ProfileDetails;
