import React, { useEffect, useState } from 'react';
import {
  useNavigate,
  useLocation
} from 'react-router-dom';
import BottomBar from '../components/BottomBar';
import backArrow from '../assets/icons/Combined Shape(1).png'
import clipboard from '../assets/icons/copy.png';
import successIcon from '../assets/icons/Frame 22442.png';
import WhatsAppHotline from "../components/HotlineButton";
import { useTranslation } from 'react-i18next';
import {addMonths} from 'date-fns';

const RedeemDetails = () => {
  const { t } = useTranslation()
  const navigate = useNavigate();
  const location = useLocation();
  const [copyModal, setCopyModal] = useState(false)
  const [shopItem, setShopItem] = useState(null)
  const localtoken = localStorage.getItem('user-token');
  const dateString = location?.state?.createdAt; 
  const date = new Date(dateString); 
  const monthsToAdd = 3;
  const formattedExpDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(addMonths(date, monthsToAdd));
  
  useEffect(() => {
    if (!localtoken) navigate('/landing')
  }, [])

  return (
    <div>
      <div>
        <div style={{ paddingTop: '80px' }}>
          <img className='d-block ml-4 cursor-pointer' onClick={() => navigate(-1)} src={backArrow} alt="" />
          <img
            className='fit-contain'
            src={location?.state?.rewardInstance?.reward?.imageUrl}
            alt=""
            style={{ width: '200px' }}
          />
        </div>
      </div>
      <WhatsAppHotline />

      <div className="px-2" style={{
        paddingBottom: '50px'
      }}>
        <div>
          <p style={{ fontSize: '24px', fontWeight: '700' }}>
            {shopItem?.name}
          </p>
        </div>
        <h1
          className="montserrat"
          style={{ fontSize: '22px' }}
        >
          {location?.state?.rewardInstance?.reward?.name}
        </h1>

        <div className="mt-1">
          <div className='d-flex pr-1 pb-1 justify-content-between' style={{ boxShadow: "0px 4px 4.300000190734863px 0px rgba(0, 0, 0, 0.1)", borderRadius: '5px' }}>
            <div>
              <p
                className='t-lgrey xs-t montserrat-12'
                style={{
                  fontWeight: '600',
                  marginLeft: "8px",
                  textAlign: "left"
                }}
              // onClick={() => handleToggleType('Product')}
              >
                {t("Expires On")}
              </p>
              <p className="montserrat-15" style={{ marginLeft: '8px', textAlign: "left" }}>{formattedExpDate}</p>
            </div>
            <div
              style={{ margin: "auto 0", width: '40%' }}
            >
              <div
                className="px-1 py-1 center-content cursor-pointer t-white"
                style={{
                  backgroundColor: "#fe5000",
                  borderRadius: "8px",
                }}
                onClick={() => {
                  if (location?.state?.type !== "sPay") {
                    navigator.clipboard.writeText(location?.state?.rewardInstance?.value);
                    setCopyModal(true)
                    setTimeout(() => {
                      setCopyModal(false);
                    }, 3000);
                  }
                }}
              >
                <p style={{ marginRight: "5px", color: '#feeae0' }}>{location?.state?.rewardInstance?.value}</p>
                <img
                  src={clipboard}
                  className="fit-contain"
                  style={{ width: "16px" }}
                  alt=""
                />
              </div>
            </div>
          </div>
          {/* {type === 'Product' && ( */}
          <div>
            <h4 className='mt-2 t-grey align-left montserrat-14'>{t("How to Redeem Your Touch 'n Go Reload PIN ?")}</h4>
            < ol
              className='t-grey mt-1 px-2 small-t montserrat-12'
              style={{
                color: '#424242',
                textAlign: 'justify',
                textJustify: 'auto',
                fontWeight: '400',
              }}
            >

              <li className="my-1">
                {t('Click on "TNG eWallet Reload PIN" below of the page')}
                <li className="my-1">{t('Click "Reload"')}</li>
                <li className="my-1">
                  {t('Click "eWallet Balance"')}</li>
                <li className="my-1">
                  {t("Open the Touch 'n Go eWallet Reload PIN App")}</li>
                <li className="my-1">{t('Key in the TNG eWallet Reload PIN and click "Reload Now"')}</li>
                <li className="my-1">{t("Successfully redeem Touch 'n Go eWallet voucher")}</li>
              </li>
            </ol>
            <h4 className='t-grey mt-1 align-left montserrat-14'>{t("Terms and Conditions")}</h4>
            <ul
              className='t-grey px-2 small-t montserrat-12'
              style={{
                color: '#424242',
                textAlign: 'justify',
                textJustify: 'auto',
                fontWeight: '400',
                marginBottom: '60px',
              }}
            >
              <li className="my-1">
                {t("Only ONE (1) Reload PIN Reward can be used per reload.")}
              </li>
              <li className="my-1">{t('To utilize the Reload Pin, log in on the microsite. At "Rewards", tap on the "View Now" button under your rewards. Then, tap on the copy icon next to the Voucher Code of the respective rewards and follow the steps provided.')}</li>
              <li className="my-1">
                {t("Used Reload Pin Reward are non-reversible. Once used, the amount is not exchangeable nor refundable for credits, cash or such replacement in part or in full.")}
              </li>
              <li className="my-1">
                {t("TNG Digital will not in any way contact users for any personal information or account credentials for this Campaign.")}
              </li>
              <li className="my-1">
                {t('Reload Pin will be expired on ')}<span className="t-red">31 {t('May')} 2023.</span>
              </li>
            </ul>
          </div>
        </div>
        {copyModal ?
          <div className="copied">
            <img src={successIcon} style={{ width: '30%' }} className="d-block m-auto mb-1" alt="" />
            <p className="align-center t-white font-weight-bold">{t('copied')}</p>
          </div> : null}
      </div>
      <BottomBar page={'pointShop'} />
    </div>
  );
};

export default RedeemDetails;