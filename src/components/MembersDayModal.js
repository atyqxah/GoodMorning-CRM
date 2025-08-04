import membersDayPopup from "../assets/MembersDay-Popup.svg";
import membersDayPopupClose from "../assets/MembersDay-Popup-Close.svg";
import { useNavigate } from "react-router-dom";

const MembersDayModal = ({ onClose, open }) => {
    const navigate = useNavigate();
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
      }}
      onClick={onClose}
    >
      <div
      style={{position: 'relative'}}
      className="members-day-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <img  style={{position: 'absolute', top: '10px', right: '40px', cursor: 'pointer'}} src={membersDayPopupClose} className onClick={onClose} alt="Members Day Popup Close" />
        <img src={membersDayPopup} alt="Members Day Popup" />
        <div className="members-day-modal-content">
          <p>Purchase today and enjoy</p>
          <span style={{ fontSize: "24px", fontWeight: "bold", color: '#fe5000' }}>2x points</span>
          <span> - one day only!</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '15px'}}>

          <button onClick={() => navigate('/upload')} style={{color: 'white', backgroundColor: '#fe5000', padding: '10px', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer'}}>Upload Receipt Now!</button>
          <button onClick={onClose} style={{color: '#fe5000', background: 'transparent', padding: '10px', borderRadius: '5px', border: '1px solid #fe5000', fontWeight: 'bold', cursor: 'pointer'}}>Maybe Later</button>
          <a href="/members-day/guide" style={{fontSize: '12px', textDecoration:'underline', color: '#fe5000', cursor: 'pointer' }}>How it works?</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembersDayModal;
