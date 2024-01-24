import { useState, useEffect } from "react";
import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import axiosClient from "../utils/axiosClient";
import { useLocation, useNavigate } from "react-router-dom";
import { Collapse } from "antd";
const { Panel } = Collapse;

const HelpCenter = () => {
  const navigate = useNavigate()
  const [tab, setTab] = useState('faq');

  return (
    <div id="help-page" className="px-3">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus">Help</h2>
        <img src={cart} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
      </div>
      <div className="mt-2 d-flex justify-content-between">
        <div onClick={() => setTab('faq')} className={`help-btn ${tab === 'faq' ? 'active' : 'inactive'}`}>FAQ</div>
        <div onClick={() => setTab('tnc')} className={`help-btn ${tab === 'tnc' ? 'active' : 'inactive'}`}>Terms & Conditions</div>
        <div onClick={() => setTab('pp')} className={`help-btn ${tab === 'pp' ? 'active' : 'inactive'}`}>Privacy Policy</div>
      </div>
      {tab === 'faq' ? <>
        <h4 className="my-2 align-left">Campaign Related (1 July - 31 December)</h4>
        <Collapse
          style={{
            backgroundColor: "rgba(0,0,0,0.0)",
            textAlign: "left",
          }}
          bordered={false}
          defaultActiveKey={['']}
          expandIconPosition="end"
          accordion
        >
          <Panel
            key="1"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'

          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
          <Panel
            key="2"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'
          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
          <Panel
            key="3"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'
          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
        </Collapse>
        <h4 className="my-2 align-left">General</h4>
        <Collapse
          style={{
            backgroundColor: "rgba(0,0,0,0.0)",
            textAlign: "left",
          }}
          bordered={false}
          defaultActiveKey={['']}
          expandIconPosition="end"
          accordion
        >
          <Panel
            key="1"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'

          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
          <Panel
            key="2"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'
          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
          <Panel
            key="3"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'
          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
          <Panel
            key="4"
            className="collapse-line"
            header='Lorem ipsum dolor sit amet?'
          >
            <p>
              Lorem ipsum dolor sit amet. Qui atque voluptas vel nesciunt dolorem est rerum maxime. Ut corporis necessitatibus in eligendi earum At saepe en          </p>
          </Panel>
        </Collapse></> : null}

      <BottomBar page={'profile'} />
    </div>
  )
}

export default HelpCenter;