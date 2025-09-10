import { useEffect, useRef, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { saveReceipts, saveUser } from "../redux/slices/userSlice";
import backArrow from "../assets/icons/Combined Shape(1).png";
import cart from "../assets/icons/Vector.png";
import { useNavigate } from "react-router-dom";
import { message, Tabs, Select } from "antd";
import BottomBar from "../components/BottomBar";
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from "react-i18next";
import ReceiptDetailsModal from "../components/ReceiptDetailsModal";

const { TabPane } = Tabs;

const Submissions = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { receipts, user } = useSelector(state => state.user);
  const [pointHistory, setPointHistory] = useState([]);
  const [filteredPointHistory, setFilteredPointHistory] = useState([]);
  const [filteredReceipts, setFilteredReceipts] = useState([]);
  const campaignId = process.env.REACT_APP_CAMPAIGN_ID;
  const [activeTab, setActiveTab] = useState("mySubmission");
  const doublePointsCampaignId = "d79ffd4f-cde4-427d-b454-9a8426c2eab9";
  const localtoken = localStorage.getItem("user-token");
  const [userCart, setUserCart] = useState([]);
  const [openReceiptDetails, setOpenReceiptDetails] = useState(null);
  const [selectedReceiptDetails, setSelectedReceiptDetails] = useState(null);
  const ref = useRef(null);

  const handleOnOpenReceiptDetails = receiptId => {
    setOpenReceiptDetails(true);
    const selectedReceipt = receipts.find(receipt => receipt.getSubmissionInfo.id === receiptId);
    if (selectedReceipt) {
      setSelectedReceiptDetails({
        id: selectedReceipt.getSubmissionInfo.id,
        status: getStatusText(selectedReceipt.getSubmissionInfo.status),
        receiptImageSrc: selectedReceipt.imageUrl,
        reason : selectedReceipt?.getSubmissionInfo?.reason || ""
      });
    }
  }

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

  useEffect(() => {
    const checkSubmissionDetails = async () => {
      try {
        const campaignIds = [campaignId, doublePointsCampaignId];

        if (user && user.registeredByRetailerId) {
          const campaignRes = await axiosClient.get(
            `/campaigns?retailerId=${user.registeredByRetailerId}&type=RECEIPT`
          );

          if (campaignRes.data && campaignRes.data[0]) campaignIds.push(campaignRes.data[0].id);
        }

        const queryString = `?campaignIds=${campaignIds.join("&campaignIds=")}`;
        // console.log(queryString);
        const res = await axiosClient.get(`/submissions${queryString}`);
        // console.log(res.data);
        if (res.data && res.data.getFinalSubmissionInfo && res.data.getFinalSubmissionInfo.length)
          dispatch(
            saveReceipts(res.data.getFinalSubmissionInfo.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)))
          );

        // const res = await axiosClient.get(`/submissions?campaignId=${campaignId}`);
        // let normalReceipts = res.data.getFinalSubmissionInfo;
        // const doubleRes = await axiosClient.get(`/submissions?campaignId=${doublePointsCampaignId}`);
        // if (doubleRes && doubleRes.data.getFinalSubmissionInfo.length) {

        //   for (let i = 0; i < doubleRes.data.getFinalSubmissionInfo.length; i++) {
        //     normalReceipts.push(doubleRes.data.getFinalSubmissionInfo[i])
        //   }
        // }
        // dispatch(saveReceipts(normalReceipts))
      } catch (e) {
        console.error(e);
        message.error(e.message);
      }
    };
    checkSubmissionDetails();
    const checkPointsHistory = async () => {
      try {
        const res = await axiosClient.get("/points/get");
        if (res) {
          // console.log(res.data);
          setPointHistory(res.data.data);
        }
      } catch (e) {
        message.error(e.message);
      }
    };
    checkPointsHistory();
  }, [user]);

  useEffect(() => {
    const filterEarned = pointHistory.length && pointHistory.filter(e => e.operation === "CREDIT");
    setFilteredPointHistory(filterEarned);
  }, [pointHistory]);

  useEffect(() => {
    if (receipts && receipts.length) {
      const filtered = receipts.filter(
        e => e.getSubmissionInfo.type === "RECEIPT" && e.getSubmissionInfo.receipts.length
      );
      setFilteredReceipts(filtered);
    }
  }, [receipts]);

  const getStatusColor = status => {
    switch (status) {
      case "COMPLETED":
        return "approved-color";
      case "PENDING":
        return "processing-color";
      case "CANCELLED":
        return "rejected-color";
      default:
        return "";
    }
  };

  const getStatusText = status => {
    switch (status) {
      case "COMPLETED":
        return t("Approved");
      case "PENDING":
        return t("Processing");
      case "CANCELLED":
        return t("Rejected");
      default:
        return "";
    }
  };

  const handleTabChange = key => {
    setActiveTab(key);
    // console.log(activeTab)
  };

  const renderSelect = () => {
    if (activeTab === "mySubmission") {
      return (
        <Select
          defaultValue={t("All")}
          className="montserrat"
          style={{
            fontWeight: 600,
            width: "130px",
            top: `${filteredReceipts && filteredReceipts.length > 2 ? "0%" : "3%"}`,
            right: "5%",
            position: "absolute",
            fontSize: "12px"
          }}
          onChange={onSubmissionChange}
          options={[
            {
              value: "all",
              label: t("All")
            },
            {
              value: "processing",
              label: t("Processing")
            },
            {
              value: "rejected",
              label: t("Rejected")
            },
            {
              value: "approved",
              label: t("Approved")
            }
          ]}
        />
      );
    } else if (activeTab === "pointHistory") {
      return (
        <Select
          defaultValue={t("Points Earned")}
          style={{
            fontWeight: 600,
            width: "130px",
            top: `${pointHistory && pointHistory.length > 2 ? "0%" : "3%"}`,
            right: "5%",
            position: "absolute"
          }}
          onChange={onPointsChange}
          options={[
            {
              value: "earned",
              label: t("Points Earned")
            },
            {
              value: "spent",
              label: t("Points Spent")
            }
          ]}
        />
      );
    }
  };

  const onPointsChange = value => {
    if (value === "spent") {
      const filterSpent = pointHistory.filter(e => e.operation === "DEBIT");
      setFilteredPointHistory(filterSpent);
    } else if (value === "earned") {
      const filterEarned = pointHistory.filter(e => e.operation === "CREDIT");
      setFilteredPointHistory(filterEarned);
    }
  };

  const onSubmissionChange = value => {
    if (value === "all") {
      setFilteredReceipts(receipts);
    } else if (value === "rejected") {
      const filterEarned = receipts.filter(e => e.getSubmissionInfo.status === "CANCELLED");
      setFilteredReceipts(filterEarned);
    } else if (value === "processing") {
      const filterEarned = receipts.filter(e => e.getSubmissionInfo.status === "PENDING");
      setFilteredReceipts(filterEarned);
    } else if (value === "approved") {
      const filterEarned = receipts.filter(e => e.getSubmissionInfo.status === "COMPLETED");
      setFilteredReceipts(filterEarned);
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
    <div id="submissions-page" style={{ paddingBottom: "100px"}} ref={ref}>
      <ReceiptDetailsModal prevReceiptImageSrc={selectedReceiptDetails?.receiptImageSrc} status={selectedReceiptDetails?.status} isOpen={openReceiptDetails} setIsOpen={setOpenReceiptDetails} containerRef={ref} prevCampaignEntryId={selectedReceiptDetails?.id} reason={selectedReceiptDetails?.reason}/>
      <div id="help-page" className="pos-rel">
        <div className="px-3 d-flex justify-content-between mt-5" style={{ alignItems: "center" }}>
          <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
          <h2 className="bauhaus" style={{ fontSize: "27px" }}>
            {t("History")}
          </h2>
          <div className="pos-rel">
            <img
              src={cart}
              style={{ width: "24px" }}
              onClick={() => navigate("/cart")}
              className="fit-contain"
              alt=""
            />
            {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
          </div>
        </div>
        <WhatsAppHotline />

        <Tabs activeKey={activeTab} onChange={handleTabChange} tabBarStyle={{ width: "100%" }}>
          <TabPane tab={t("My Submissions")} key="mySubmission">
            {renderSelect()}
            <div className="sales-container px-3 mt-5">
              {filteredReceipts && filteredReceipts.length
                ? filteredReceipts.map(receipt => (
                    <div key={receipt.getSubmissionInfo.id} className="box-style-3 d-flex">
                      <div
                        className="receipt-info p-3"
                        style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "25%" }}
                      >
                        <img
                          src={receipt.imageUrl}
                          alt="Receipt"
                          style={{ width: "80px", borderRadius: "6px", maxHeight: "75px" }}
                        />
                        <p className="date montserrat" style={{ fontSize: "16px" }}>
                          {new Date(receipt.getSubmissionInfo.createdAt).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                      <div className="text-info p-3 text-center" style={{ width: "60%" }}>
                        <p className="invoice-number montserrat" style={{ fontSize: "16px" }}>
                          {receipt.getSubmissionInfo.receipts[0].invoiceNo}
                        </p>
                        <div className="amount montserrat" style={{ fontSize: "32px" }}>
                          RM {parseFloat(receipt.getSubmissionInfo.receipts[0].amount).toFixed(2)}
                        </div>
                        <button
                          onClick={() => getStatusText(receipt.getSubmissionInfo.status) === `${t('Rejected')}` && handleOnOpenReceiptDetails(receipt.getSubmissionInfo.id)}
                          style={{ fontSize: "24px", width: "100%", border: 'none', cursor: `${getStatusText(receipt.getSubmissionInfo.status) === `${t('Rejected')}` ? 'pointer' : 'default'} ` }}
                          className={`montserrat attendance-status-${getStatusColor(receipt.getSubmissionInfo.status)}`}
                        >
                          {getStatusText(receipt.getSubmissionInfo.status)}
                        </button>
                      </div>
                    </div>
                  ))
                : null}
            </div>
          </TabPane>
          <TabPane tab={t("Points History")} key="pointHistory" >
            <div style={{marginTop: '50px'}}>
            {renderSelect()}
            {filteredPointHistory.length &&
              filteredPointHistory.map(transaction => (
                <div key={transaction.id} className="mt-2 sales-container px-3">
                  <div style={{marginTop: '10px', paddingTop: `${transaction.description.includes("Happy Hour") ? '10px' : '0px'}`, boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.25)'}}>                 
                  {transaction.description.includes("Happy Hour") && <div style={{width: 'fit-content',background: '#fe5000', fontWeight: 'bold' , padding: '4px 24px' , borderEndEndRadius: '15px', borderTopRightRadius: '15px'}}><p style={{color: 'white'}}>Member's Day {transaction.description.match(/\d+\.?\d*/)[0]}x Points</p></div>}
                  <div className="box-style-3 d-flex" style={{position: 'relative'}}>
                    <div className="receipt-info p-3">
                      
                      <div className="invoice-number font-weight-bold montserrat" style={{ fontSize: "16px" }}>
                        {new Date(transaction.updatedAt)
                          .toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          })
                          .toUpperCase()}
                      </div>
                      <p className="align-left mt-1">
                        {transaction.sourceType === "ADMIN" ? transaction.description : null}
                      </p>
                    </div>
                    <div className="text-info p-3 text-center">
                      <p className="invoice-number font-weight-bold montserrat" style={{ fontSize: "16px" }}>
                        {transaction.operation === "CREDIT" ? t("Points Earned") : t("Points Spent")}
                      </p>
                      <h2 className="amount montserrat" style={{ fontSize: "32px" }}>
                        {transaction.value} {t("pts")}
                      </h2>
                    </div>
                  </div>
                  </div> 
                </div>
              ))}
            </div>

          </TabPane>
        </Tabs>
      </div>
      <BottomBar page={"history"} />
    </div>
  );
};

export default Submissions;
