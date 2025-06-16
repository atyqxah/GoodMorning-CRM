import { useState, useEffect } from "react";
import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Vector.png';
import { useNavigate } from "react-router-dom";
import { Collapse, message } from "antd";
import skuTable from '../assets/Screenshot 2024-01-26 160117.png';
import tierTable from '../assets/Screenshot 2024-01-26 155742.png';
import tnc from '../assets/goodmorningTnc.pdf';
import pdpa from '../assets/GoodMorning CRM_ Privacy Policy Template_V1_ 11012024 (Approved).pdf';
import WhatsAppHotline from "../components/HotlineButton";
import axiosClient from "../utils/axiosClient";
import { useTranslation } from "react-i18next";

const { Panel } = Collapse;

const HelpCenter = () => {
  const { t } = useTranslation();
  const navigate = useNavigate()
  const [tab, setTab] = useState('faq');
  const localtoken = localStorage.getItem('user-token');
  const [userCart, setUserCart] = useState([])

  // useEffect(() => {
  //   if (!localtoken) navigate('/landing')
  // }, [])

  const goodMorningProducts = [
  "VGrains 850g",
  "VGrains Sachet in Box (12 Sachets x 30g)",
  "VPlus 850g",
  "VPlus Sachet in Box (12 Sachets x 30g)",
  "V18 1kg",
  "V18 Convenience Pack (6 Sachets x 30g)",
  "GSure 900g",
  "GSure Sachet in Box (7 Sachets x 60g)",
  "GSure Value Box 1.6kg (4 Packs x 400g)",
  "Pea Protein 1kg",
  "VKids 900g",
  "Tiger Milk Mushroom 50g",
  "Popcorn with MyVPro 70g",
  "Mixed Berry Juice with MyVPro 100ml",
  "GSure Enhanced Formula 850g",
  "GSure Enhanced Formula (Sachets In Box) 12 x 30g",
  "NevG Tablet (30 tablets x 1000mg)",
  "Ezzence with Tiger Milk Mushroom 70g",
  "Ezzence with Lion’s Mane Mushroom 70g"
];


  useEffect(() => {
    const fetchuserCartSummary = () => {
      axiosClient
        .get('/carts/summary')
        .then((result) => {
          if (result?.data?.data) {
            Array.isArray(result.data.data.cartItems) &&
              setUserCart(result.data.data.cartItems)
          } else {
            console.error('result: ', result);
          }
        })
        .catch((err) => {
          console.error('fetchuserCartSummary: ', err);
          message.error(err?.message || 'Error occur on fetching carts');
        });
    };
    fetchuserCartSummary()
  }, [])

  return (
    <div id="help-page" className="px-3" style={{ paddingBottom: '200px' }}>
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus-27">{t('Help')}</h2>
        <div className="pos-rel">
          <img src={cart} style={{ width: '24px' }} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
          {userCart && userCart.length ? <div className="orange-bubble">{userCart.length}</div> : null}
        </div>
      </div>
      <WhatsAppHotline />

      <div className="mt-2 d-flex justify-content-between">
        <div onClick={() => setTab('faq')} className={`montserrat-12 help-btn ${tab === 'faq' ? 'active' : 'inactive'}`}>{t('FAQ')}</div>
        <div onClick={() => setTab('tnc')} className={`montserrat-12 help-btn ${tab === 'tnc' ? 'active' : 'inactive'}`}> <a href={tnc} className="no-underline" style={{ color: '#feb695' }} target="_blank" rel="noreferrer">{t('Terms & Conditions')}</a></div>
        <div onClick={() => setTab('pp')} className={`montserrat-12 help-btn ${tab === 'pp' ? 'active' : 'inactive'}`}> <a href={pdpa} className="no-underline" style={{ color: '#feb695' }} target="_blank" rel="noreferrer">{t('Privacy Policy')}</a></div>
      </div>
      {tab === 'faq' ? <>
        <h4 className="my-2 align-left montserrat-16">GoodMorning Loyalty</h4>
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
            className="collapse-line montserrat-15"
            header='What is GoodMorning Loyalty?'

          >
            <p>

              GoodMorning Loyalty (“Program”) is a program organized by GoodMorning Global Sdn Bhd (“Organizer”). Loyalty members (“Participants”) can redeem GoodMorning Products and Touch ‘n Go Reload PINs based on the points earned related to participating products purchased. </p>
          </Panel>
          <Panel
            key="2"
            className="collapse-line montserrat-15"
            header='What is the tiering of the Program?'
          >
            <p>
              <img src={tierTable} className="full-width fit-contain" alt="" /></p>
          </Panel>
          <Panel
            key="3"
            className="collapse-line montserrat-15"
            header='What are the participating brands and products? 
'
          >

              {goodMorningProducts.map((item, index) => <p  key={index}>{item}</p>)}
          </Panel>
          <Panel
            key="4"
            className="collapse-line montserrat-15"
            header=' How long is the duration of the campaign?
'
          >
            <p>
              This Program will run from 00:00 on 1st February 2024 and ongoing (Malaysian Time Zone) (“Program Period”). The members can submit the receipt during the Program period. </p>
          </Panel>
          <Panel
            key="5"
            className="collapse-line montserrat-15"
            header='How do I participate and be entitled to the GoodMorning Loyalty Points?'
          >
            <p>
              Step 1: Purchase any GoodMorning products from any outlets
              <br />
              Step 2: Upload full receipt of good purchase to GoodMorning Loyalty microsite
              <br />
              Step 3: Earn 1 points for each RM1 spent
              <br />
              Step 4: Points earned can be use in Reward Shop to redeem GoodMorning Products or Touch 'n Go eWallet Reload PINs
            </p>
          </Panel>
          <Panel
            key="6"
            className="collapse-line montserrat-15"
            header='Where can I send my enquiries or feedback?'
          >
            <p>
              You may contact us through WhatsApp 013-911 1818 GoodMorning Customer Hotline (Monday to Friday (9am to 6pm).
            </p>
          </Panel>
          <Panel
            key="7"
            className="collapse-line montserrat-15"
            header='What are the items available for redemption with the points earned?'
          >
            <p>
              <img src={skuTable} alt="" className="full-width fit-contain" />
            </p>
          </Panel>
          <Panel
            key="8"
            className="collapse-line montserrat-15"
            header='When will the Item be delivered?'
          >
            <p>
              Fulfillment of item will be delivered via GoodMorning warehouse. Participants can redeem Touch 'n Go eWallet Reload PINs via GoodMorning’s microsite.
            </p>
          </Panel>
          <Panel
            key="9"
            className="collapse-line montserrat-15"
            header='Is a handwritten receipt acceptable?'
          >
            <p>
              Only digital receipts are valid.
            </p>
          </Panel>
          <Panel
            key="10"
            className="collapse-line montserrat-15"
            header='If the receipt includes other items (not GoodMorning products)?'
          >
            <p>
              Only fill in the total amount of GoodMorning products.
            </p>
          </Panel>
        </Collapse></> : null
      }
      <BottomBar page={'profile'} />
    </div >
  )
}

export default HelpCenter;