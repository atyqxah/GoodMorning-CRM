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
import { differenceInMilliseconds } from "date-fns";
import axiosClient from "../utils/axiosClient";
import WhatsAppHotline from "../components/HotlineButton";

//TODO Do localization / translation
const MembersDay = () => {
  const [isMembersDay, setIsMembersDay] = useState(false);
  const [loyaltyCampaign, setLoyaltyCampaign] = useState();

  const navigate = useNavigate();
  const { t } = useTranslation();
  const guideSteps = [
    {
      icon: shopIcon,
      title: t("Shop as Usual"),
      description:
        t("Make a purchase of any GoodMorning product on 18th from participating stores."),
    },
    {
      icon: uploadIcon,
      title: t("Submit Your Receipt"),
      description:
        t("Upload the receipt for your GoodMorning purchase made on the 18th"),
    },
    {
      icon: goodMorningIcon,
      title: t("Earn 2x Points!"),
      description: t("Once approved, your points will be doubled automatically!"),
    },
  ];

  const membersDayCountdown = () => {
    const now = new Date();
    const startingIn = loyaltyCampaign?.config?.happyHour[0].startAt;
    const endingIn = loyaltyCampaign?.config?.happyHour[0].endAt;

    const starting = new Date(startingIn + "T00:00:00");
    const ending = new Date(endingIn + "T00:00:00");

    if (now.getTime() < starting.getTime()) {
      return differenceInMilliseconds(starting, now);
    } else if (now.getTime() < ending.getTime()) {
      return differenceInMilliseconds(ending, now);
    }

    return 0;
  };

  const [realTimeCountdown, setRealTimeCountdown] = useState(
    new Date(membersDayCountdown())
  );
  const diffDays = Math.floor(realTimeCountdown / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(realTimeCountdown / (1000 * 60 * 60));
  const diffMinutes = Math.floor((realTimeCountdown / (1000 * 60)) % 60);
  const diffSeconds = Math.floor((realTimeCountdown / 1000) % 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeCountdown(new Date(membersDayCountdown()));

      const now = new Date();
      const startingIn = loyaltyCampaign?.config?.happyHour[0].startAt;
      const endingIn = loyaltyCampaign?.config?.happyHour[0].endAt;
      const starting = new Date(startingIn + "T00:00:00");
      const ending = new Date(endingIn + "T00:00:00");

      if (now.getTime() < starting.getTime()) setIsMembersDay(false);
      else if (now.getTime() < ending.getTime()) setIsMembersDay(true);
    }, 1000);
    return () => clearInterval(interval);
  });

  useEffect(() => {
    const getLoyaltyCampaign = async () => {
      const res = await axiosClient
        .get(
          `${process.env.REACT_APP_API_DOMAIN_URL}/campaigns/${process.env.REACT_APP_CAMPAIGN_ID}`
        )
        .then((res) => res.data);
      setLoyaltyCampaign(res);
    };

    getLoyaltyCampaign();
  }, []);

  return (
    <>
      <WhatsAppHotline />
    
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        marginBottom: "120px",
        overflowX: "hidden",
      }}
    >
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
              style={{ cursor: "pointer", zIndex: 500 }}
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
              {t("Member\'s Day")}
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
              <h1 style={{ fontSize: "36px" }}>{t("Earn")}</h1>
              <h1 style={{ fontSize: "36px", color: "#fe5000" }}>{t("2x Points")}</h1>
            </div>
            <h2>{t("on 18th Every Month!")}</h2>
            {realTimeCountdown.getTime() <= 24 * 60 * 60 * 1000 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "20px auto",
                  fontWeight: "bold",
                }}
              >
                <p style={{ fontSize: "12px" }}>
                  {isMembersDay ? t("Ends in:") : t("Starts in")}
                </p>
                <div
                  style={{
                    color: "white",
                    display: "flex",
                    marginLeft: "5px",
                    gap: "3px",
                  }}
                >
                  <div className="countdown-container">{diffHours}</div>
                  <span style={{ color: "black" }}>:</span>
                  <div className="countdown-container">{diffMinutes}</div>
                  <span style={{ color: "black" }}>:</span>
                  <div className="countdown-container">{diffSeconds}</div>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "bold",
                  margin: "20px auto",
                }}
              >
                <p style={{ fontSize: "12px" }}>
                  {isMembersDay ? t("Ends in:") : t("Starts in")}
                </p>
                <div
                  className="countdown-container"
                  style={{ margin: "0 5px 0 5px" }}
                >
                  {diffDays}
                </div>
                <p style={{ fontSize: "12px" }}>{t("Days")}</p>
              </div>
            )}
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
          <h4>{t("Normal day")}</h4>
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
            {t("(Upon spending RM50)")}
          </p>
        </div>
        <img style={{ margin: "auto" }} src={rightWhiteArrow} />
        <div>
          <h4>
            {t("On 18th")} <br />
            {t("(2x Points)")}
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
            {t("(Upon spending RM50)")}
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
        <p>{t("How does it work?")}</p>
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
            <div
              key={idx}
              style={{
                width: "100%",
                display: "flex",
                gap: "16px",
                alignItems: "center",
                boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.25)",
                borderRadius: "12px",
                padding: "12px",
              }}
            >
              <h1 style={{ color: "#fe5000" }}>{idx + 1}</h1>
              <img src={step.icon} />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  textAlign: "left",
                }}
              >
                <h4 style={{ fontWeight: "400" }}>{step.title}</h4>
                <p style={{ color: "#7d2700" }}>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <h2 style={{ margin: "0 24px", color: "#fe5000" }}>
        {t("Enjoy this exclusive reward on the 18th of every month - don't miss it!")}
      </h2>
      <button
        onClick={() => navigate("/upload")}
        style={{
          margin: "0 24px",
          background: "#fe5000",
          color: "white",
          padding: "12px",
          borderRadius: "5px",
          fontSize: "18px",
          fontWeight: "bold",
          border: "none",
          cursor: "pointer",
        }}
      >
        {t("Submit now")}
      </button>
      <BottomBar />
    </div>
    </>
  );
};

export default MembersDay;
