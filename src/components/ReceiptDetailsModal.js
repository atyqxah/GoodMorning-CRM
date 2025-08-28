import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ReceiptDetailsModal = ({
  isOpen,
  setIsOpen,
  containerRef,
  status,
  prevReceiptImageSrc,
  prevCampaignEntryId,
  reason
}) => {
  const [height, setHeight] = useState(0);
  const campaignId = process.env.REACT_APP_CAMPAIGN_ID; 
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();

    useEffect(() => {
    if (containerRef?.current)
      setHeight(containerRef.current.offsetHeight + 200);
  }, [containerRef, isOpen]);

  //************************API CALLS *******************************/
  const checkCampaignValidity = async () => {
    try {
      const { data } = await axiosClient.get(
        `campaigns/${campaignId}/validity`
      );
      return data.data.isValid;
    } catch (error) {
      console.error("Error checking campaign validity:", error);
      throw error;
    }
  };

  const reUploadReceipt = async ({ newReceiptImage }) => {
    try {
      const { data } = await axiosClient.post(
        "campaigns/entries",
        {
          campaignId,
          type: "RECEIPT",
          selectedRewardIds: [],
          data: {
            imageData: newReceiptImage,
            prevCampaignEntryId,
          },
        },
        { headers: { "accept-version": "~1" } }
      );

      if (data.status) return true;
    } catch (error) {
      console.error("Error re-uploading receipt:", error);
      throw error;
    }
  };

  const uploadImage = async (reqData) => {
    try {
      const { data } = await axiosClient.post(
        `campaigns/${campaignId}/upload-image`,
        reqData,
        {
          headers: {
            "accept-version": "~2",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return data.data;
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error;
    }
  };

  //****************************************************************/


  const handleFileChange = async (event) => {
    setIsLoading(true);
    const isValid = await checkCampaignValidity();

    if (!isValid) {
      setIsLoading(false);
      setIsOpen(false);
      alert("Campaign is no longer valid.");
      return;
    }

    const file = event.target.files[0];
    const formData = new FormData();

    formData.append("image", file);
    const uploadResponse = await uploadImage(formData);

    if (!uploadResponse) return setIsLoading(false);

    const res = await reUploadReceipt({ newReceiptImage: uploadResponse });

    if(!res) {
      alert("Failed to re-upload receipt. Please try again.");
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    setIsOpen(false);
    window.location.reload();
  };



  if (!isOpen) return null;

  return (
    <div
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        position: "absolute",
        height: height,
        width: "100vw",
        zIndex: 10000,
        left: 0,
        top: 0,
      }}
    >
      <div
        style={{
          transform: "translate(-50%, -50%)",
          background: "#fff3ed",
          borderRadius: "15px",
          position: "fixed",
          padding: "20px",
          height: "auto",
          width: "80%",
          left: "50%",
          top: "50%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <img
            src={prevReceiptImageSrc}
            alt="Receipt Image"
            style={{
              margin: "0 auto",
              width: "100px",
              height: "100px",
              borderRadius: "10px",
            }}
          />
          <p style={{ fontSize: "26px", fontWeight: "bold", color: "#300f00" }}>
            {status}
          </p>
          <div>
            <span>{t("Your submission has been rejected:")}</span>
            <br />
            <span style={{ fontWeight: "bold", color: "#300f00" }}>
              {" "}
              {reason || "No reason provided"}
            </span>
          </div>
          <p>{t("Kindly upload your receipt again.")}</p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "100%",
              margin: "0 auto",
            }}
          >
            <>
              <label
                htmlFor="upload-again"
                style={{
                  padding: "10px",
                  border: "none",
                  color: "white",
                  background: isLoading ? "#9c9c9c" : "#fe5000",
                  fontWeight: "bold",
                  fontSize: "18px",
                  borderRadius: "5px",
                  cursor: `${isLoading ? "not-allowed" : "pointer"}`,
                  display: "inline-block", // Makes label behave like button
                }}
              >
                {isLoading ? t("Uploading...") : t("Upload Again")}
              </label>
              <input
                disabled={isLoading}
                id="upload-again"
                style={{ display: "none" }}
                type="file"
                name="receiptImage"
                accept="image/jpeg, image/jpg, image/png"
                onChange={handleFileChange}
              />
            </>{" "}
            <button
              disabled={isLoading}
              style={{
                padding: "10px",
                border: "none",
                color: "white",
                background: isLoading ? "#cacacaff" : "#9c9c9c",
                fontWeight: "bold",
                fontSize: "18px",
                borderRadius: "5px",
                cursor: `${isLoading ? "not-allowed" : "pointer"}`,
              }}
              onClick={() => setIsOpen(false)}
            >
              {t("Later")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptDetailsModal;
