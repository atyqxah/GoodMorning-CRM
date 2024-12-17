import { Modal, Button } from "antd";
import failImg from "../assets/icons/Group 38257(1).png";
import { useTranslation } from "react-i18next";

const UnsuccessModal = ({ unsuccess, setUnsuccess }) => {
  const { t } = useTranslation();

  return (
    <div>
      <Modal
        open={!!unsuccess}
        okButtonProps={{ style: { display: "none" } }}
        cancelButtonProps={{ style: { display: "none" } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={failImg} className="pos-abs d-block" style={{ top: "-32%", left: "40%" }} alt="" />
          <h2 style={{ fontSize: "24px" }} className="mb-1 montserrat">
            {t("Unsuccessful")}
          </h2>
          <p className="montserrat-14">{unsuccess}</p>
          <Button onClick={() => setUnsuccess(false)} className="landing-btn montserrat" style={{ fontSize: "18px" }}>
            {t("Done")}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default UnsuccessModal;
