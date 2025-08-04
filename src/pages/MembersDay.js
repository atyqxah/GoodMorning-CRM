import { useNavigate } from "react-router-dom";
import leftArrow from "../assets/icons/left-arrow.svg";
import rightWhiteArrow from "../assets/icons/right-white-arrow.svg";
import gCoin from "../assets/icons/GCoin.svg";
import membersDayGuide from "../assets/MembersDay-Guide.svg";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import shopIcon from "../assets/icons/shop-icon.svg";
import uploadIcon from "../assets/icons/upload-icon.svg";
import goodMorningIcon from "../assets/icons/good-morning-icon.svg";
import BottomBar from "../components/BottomBar";

//TODO Do localization / translation
const MembersDay = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const guideSteps = [
    {
      icon: shopIcon,
      title: "Shop as Usual",
      description:
        "Make a purchase of any GoodMorning product on 18th from participating stores.",
    },
    {
      icon: uploadIcon,
      title: "Submit Your Receipt",
      description:
        "Upload the receipt for your GoodMorning purchase made on the 18th",
    },
    {
      icon: goodMorningIcon,
      title: "Earn 2x Points!",
      description: "Once approved, your points will be doubled automatically!",
    },
  ];

  const testCountdown = () => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(0, 0, 0, 0);
    midnight.setDate(midnight.getDate() + 1);
    return midnight.getTime() - now.getTime();
  };

  const [realTimeCountdown, setRealTimeCountdown] = useState(
    new Date(testCountdown())
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeCountdown(new Date(testCountdown()));
    }, 1000);
    return () => clearInterval(interval);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: '120px', overflowX: 'hidden' }}>
      <div
        style={{
          background: "#fff3ed",
          borderBottomLeftRadius: "32px",
          borderBottomRightRadius: "32px",
        }}
      >
        <div className="montserrat" style={{ padding: "16px 24px" }}>
          <div
            style={{
              marginBottom: "60px",
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <img
              style={{ cursor: "pointer" }}
              src={leftArrow}
              onClick={() => navigate(-1)}
            />
            <h2
              style={{
                width: "100vw",
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              Member's Day
            </h2>
            <div />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: "12px" }}>
              <h1 style={{ fontSize: "36px" }}>Earn</h1>
              <h1 style={{ fontSize: "36px", color: "#fe5000" }}>2x Points</h1>
            </div>
            <h2>on 18th Every Month!</h2>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                margin: "20px auto",
                fontWeight: "bold",
              }}
            >
              <p style={{ fontSize: "12px" }}>{t("Ends in:")}</p>
              <div
                style={{
                  color: "white",
                  display: "flex",
                  marginLeft: "5px",
                  gap: "3px",
                }}
              >
                <div className="countdown-container">
                  {realTimeCountdown.getHours()}
                </div>
                <span style={{ color: "black" }}>:</span>
                <div className="countdown-container">
                  {realTimeCountdown.getMinutes()}
                </div>
                <span style={{ color: "black" }}>:</span>
                <div className="countdown-container">
                  {realTimeCountdown.getSeconds()}
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          style={{
            padding: "0 24px",
            borderBottomLeftRadius: "32px",
            borderBottomRightRadius: "32px",
          }}
          src={membersDayGuide}
          width="100%"
          alt="Members Day Guide"
        />
      </div>
      <div
        style={{
          borderRadius: "12px",
          display: "grid",
          gridTemplateColumns: "1fr .3fr 1fr",
          alignItems: "end",
          padding: "16px 12px",
          margin: "0 24px",
          background: "#fe5000",
          color: "white",
        }}
      >
        <div>
          <h4>Normal day</h4>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <img src={gCoin} />
            <h1>50</h1>
          </div>
          <p style={{ opacity: "0.9", fontSize: "12px" }}>
            (Upon spending RM50)
          </p>
        </div>
        <img style={{ margin: "auto" }} src={rightWhiteArrow} />
        <div>
          <h4>
            On 18th <br />
            (2x Points)
          </h4>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            <img src={gCoin} />
            <h1>100</h1>
          </div>

          <p style={{ opacity: "0.9", fontSize: "12px" }}>
            (Upon spending RM50)
          </p>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p
          style={{
            width: "16px",
            height: "16px",
            background: "#fb854e",
            borderRadius: "100%",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          i
        </p>
        <p>How does it work?</p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          margin: "0 24px",
          gap: "12px",
          alignItems: "center",
        }}
      >
        {guideSteps.map((step, idx) => {
          return (
            <div style={{ display: "flex", gap: "16px", alignItems: "center", boxShadow: '0px 2px 12px rgba(0, 0, 0, 0.25)', borderRadius: '12px', padding: '12px' }}>
              <h1 style={{ color: "#fe5000" }}>{idx + 1}</h1>
              <img src={step.icon} />
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px", textAlign: 'left' }}
              >
                <h4 style={{fontWeight: '400'}}>{step.title}</h4>
                <p style={{color: '#7d2700'}}>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <h2 style={{ margin: "0 24px" , color: '#fe5000'}}>Enjoy this exclusive reward on the 18th of every month - don't miss it!</h2>
      <button onClick={() => navigate('/upload')} style={{margin: '0 24px', background: '#fe5000', color: 'white', padding: '12px', borderRadius: '5px', fontSize: '18px', fontWeight: 'bold', border: 'none', cursor: 'pointer'}}>Submit now</button>
      <BottomBar />

    </div>
  );
};

export default MembersDay;
