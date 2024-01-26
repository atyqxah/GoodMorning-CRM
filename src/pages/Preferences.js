import BottomBar from "../components/BottomBar";
import backArrow from '../assets/icons/Combined Shape(1).png';
import cart from '../assets/icons/Frame 2608361.png'
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { Checkbox, message } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import pdpa from '../assets/GoodMorning CRM_ Privacy Policy Template_V1_ 11012024 (Approved).pdf';


const Preferences = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [directMail, setDirectMail] = useState(false);
  const [email, setEmail] = useState(false);
  const [generalEmail, setGeneralEmail] = useState(false);
  const [sms, setSms] = useState(false);
  const [phoneCall, setPhoneCall] = useState(false);
  const [call, setCall] = useState(false);
  const [configs, setConfigs] = useState({})

  useEffect(() => {
    const check = async () => {
      try {
        const res = await axiosClient.get('/users/details');

        if (res) {
          console.log(res.data.data.personalInfo.configNoti)
          setConfigs(res.data.data.personalInfo.configNoti)
          // dispatch(saveUser(res.data.data.personalInfo))
          // console.log(res.data)
        }

      } catch (error) {
        console.log(error)
        message.error(error.message);
      }
    };
    check()
  }, [])

  // useEffect(() => {
  const onChange = async () => {
    try {
      //       general:{
      //     email: true
      //     },
      //     membership: {
      //         email: true,
      //             directMail:true
      //      }
      // }
      const res = await axiosClient.post('/profile/update', {
        configNoti: {
          general: { email: generalEmail },
          membership: { email, directMail, sms, phoneCall, call }
        }
      });
      if (res) {
        console.log(res.data)
        // setLoading(true)
        // setSuccess(true);
      }

    } catch (err) {
      message.error(err.message)
    }
  };
  // onChange();
  // }, [directMail, email, sms, generalEmail, phoneCall, call])

  return (
    <div id="preferences-page" className="px-3">
      <div className="d-flex justify-content-between mt-5" style={{ alignItems: 'center' }}>
        <img src={backArrow} onClick={() => navigate(-1)} className="fit-contain" alt="" />
        <h2 className="bauhaus">Preferences</h2>
        <img src={cart} onClick={() => navigate('/cart')} className="fit-contain" alt="" />
      </div>
      <p className="mt-2 align-justify">I would like to receive communication from GoodMorning Global about nutritional information, member benefits, latest products updates, partner offers and other information. Contact GoodMorning Global for any questions. For further reading, please read “<span className="t-orange"> <a href={pdpa} className="no-underline t-orange" target="_blank" rel="noreferrer">Privacy Policy</a></span>”.</p>
      <div className="d-flex justify-content-between my-3">
        <Checkbox
          onChange={() => { setDirectMail(!directMail); onChange() }}
          checked={configs?.membership?.directMail ? configs?.membership?.directMail : directMail}
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Direct Mail
        </p>
        <Checkbox
          onChange={() => { setEmail(!email); onChange() }}
          checked={configs?.membership?.email ? configs?.membership?.email : email}
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Email
        </p>
        <Checkbox
          onChange={() => { setSms(!sms); onChange() }}
          checked={configs?.membership?.sms ? configs?.membership?.sms : sms}
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          SMS
        </p>
      </div>
      <div style={{ width: '65%' }} className="d-flex my-3 justify-content-between">
        <Checkbox
          onChange={() => { setPhoneCall(!phoneCall); onChange() }}
          checked={configs?.membership?.phoneCall ? configs?.membership?.phoneCall : phoneCall}
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Phone Call
        </p>
        <Checkbox
          onChange={() => { setCall(!call); onChange() }}
          checked={configs?.membership?.call ? configs?.membership?.call : call}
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
          onChange={() => { setGeneralEmail(!generalEmail); onChange() }}
          checked={configs?.general?.generalEmail ? configs?.general?.generalEmail : generalEmail}
          className="pref-check"
        />
        <p style={{ marginLeft: '10px', lineHeight: '16px' }} className="align-left">
          Email
        </p>
      </div>
      <BottomBar page={'profile'} />
    </div>
  )
}

export default Preferences;