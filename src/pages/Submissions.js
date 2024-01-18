import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { saveReceipts } from '../redux/slices/userSlice'
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import { useNavigate } from "react-router-dom";
import { message } from "antd";

const Submissions = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { receipts } = useSelector((state) => state.user);
  const [pointHistory, setPointHistory] = useState([])
  const campaignId = process.env.REACT_APP_CAMPAIGN_ID;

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

  return (
    <div id="submissions-page">
      <div id="help-page" className="px-3">
        <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
          <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
          <h2 className="bauhaus">History</h2>
          <img src={cart} className="fit-contain" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Submissions;