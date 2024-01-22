import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { saveReceipts } from '../redux/slices/userSlice'
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import { useNavigate } from "react-router-dom";
import { message, Tabs } from "antd";
import BottomBar from '../components/BottomBar';

const { TabPane } = Tabs;


const Submissions = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { receipts } = useSelector((state) => state.user);
  const [pointHistory, setPointHistory] = useState([])
  const campaignId = process.env.REACT_APP_CAMPAIGN_ID;
  const [activeTab, setActiveTab] = useState("mySubmission");

  useEffect(() => {
    const checkSubmissionDetails = async () => {
      try {
        const res = await axiosClient.get(`/submissions?campaignId=${campaignId}`);
        console.log(res.data.getFinalSubmissionInfo)
        dispatch(saveReceipts(res.data.getFinalSubmissionInfo));
      } catch (e) {
        message.error(e.response.data.message);
      }
    };
    checkSubmissionDetails();

    const checkPointsHistory = async () => {
      try {
        const res = await axiosClient.get('/points/get');
        if (res) {
          console.log(res.data.data)
          setPointHistory(res.data.data);
        }
      } catch (e) {
        message.error(e.response.data.message);
      }
    };
    checkPointsHistory();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'approved-color';
      case 'PENDING':
        return 'processing-color';
      case 'REJECTED':
        return 'rejected-color';
      default:
        return '';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'Approved';
      case 'PENDING':
        return 'Processing';
      case 'REJECTED':
        return 'Rejected';
      default:
        return '';
    }
  };

  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  return (
    <div id="submissions-page">
      <div id="help-page" className="px-3">
        <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
          <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
          <h2 className="bauhaus">History</h2>
          <img src={cart} className="fit-contain" alt="" />
        </div>

        <Tabs activeKey={activeTab} onChange={handleTabChange} tabBarStyle={{ width: '100%' }}>
          <TabPane tab="My Submission" key="mySubmission">
            <div className="sales-container">
              {receipts.map((receipt) => (
                <div key={receipt.getSubmissionInfo.id} className="box-style-3 d-flex">
                  <div className="receipt-info p-3">
                    <img src={receipt.imageUrl} alt="Receipt" style={{ width: '100px' }} />
                    <div className="date">{new Date(receipt.getSubmissionInfo.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="text-info p-3 text-center" style={{ width: '50%' }}>
                    <p className="invoice-number">{receipt.getSubmissionInfo.receipts[0].invoiceNo}</p>
                    <div className="amount">RM {receipt.getSubmissionInfo.receipts[0].amount}</div>
                    <div className={`attendance-status-${getStatusColor(receipt.getSubmissionInfo.status)}`}>
                      {getStatusText(receipt.getSubmissionInfo.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabPane>
          <TabPane tab="Point History" key="pointHistory">
            {pointHistory.map((transaction) => (
              <div key={transaction.id} className="sales-container">
                <div className="box-style-3 d-flex">
                  <div className="receipt-info p-3">
                    <div className="invoice-number">
                      {new Date(transaction.updatedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                    <p className="invoice-number" style={{ marginTop: '10px' }}>
                      {transaction.description}
                    </p>
                  </div>
                  <div className="text-info p-3 text-center">
                    <p className="invoice-number">Points {transaction.operation === 'CREDIT' ? 'Earned' : 'Spent'}</p>
                    <div className="amount">{transaction.value} Pts</div>
                  </div>
                </div>
              </div>
            ))}
          </TabPane>
        </Tabs>
      </div>
      <BottomBar />
    </div>
  )
}

export default Submissions;