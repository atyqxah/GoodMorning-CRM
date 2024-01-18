import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import axiosClient from "../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";
import { Checkbox } from "antd";

const Preferences = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    // setLoading(true)
    try {
      const res = await axiosClient.post('/profile/update', { configNoti: { general: {}, membership: {} } });
      if (res) {
        // setLoading(true)
        // setSuccess(true);
      }

    } catch (err) {
      // setLoading(true)
      console.log("error", err);
    }
    // dispatch(editUserDetails(values));
  };

  return (
    <div id="preferences-page" className="px-3">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus">Preferences</h2>
        <img src={cart} className="fit-contain" alt="" />
      </div>
      <p className="mt-2 align-justify">I would like to receive communication from GoodMorning Global about nutritional information, member benefits, latest products updates, partner offers and other information. Contact GoodMorning Global for any questions. For further reading, please read “<span className="t-orange">Privacy Policy</span>”.</p>
      <div className="d-flex justify-content-between my-3">
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Direct Mail
        </p>
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Email
        </p>
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          SMS
        </p>
      </div>
      <div style={{ width: '65%' }} className="d-flex my-3 justify-content-between">
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Phone Call
        </p>
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Call
        </p>
      </div>
      <p className="align-justify">
        I would like to receive communication on product updates, promotions & loyalty program from GoodMorning Global. You can unsubscribe at any time by updating this page.
      </p>
      <div className="d-flex my-3">
        <Checkbox
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Email
        </p>
      </div>
      <BottomBar />
    </div>
  )
}

export default Preferences;