import { Modal, Button } from "antd";
import successImg from '../assets/icons/Group 38257.png'
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";



const SuccessModal = ({ success, setSuccess, message, registerParams = null }) => {
  const navigate = useNavigate();
  const { t } = useTranslation()

  return (
    <div>
      <Modal
        open={success}
        okButtonProps={{ style: { display: 'none' } }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={successImg} className="pos-abs d-block" style={{ top: '-32%', left: '40%' }} alt="" />
          <h2 style={{ fontSize: '24px' }} className="mb-1 montserrat">{t('Success')}</h2>
          <p className="montserrat-14">{message}</p>
          <Button onClick={() => {
            setSuccess(false);
            registerParams ? navigate("/register" + (registerParams.queryString ? registerParams.queryString : ''), {state: registerParams}) : navigate('/home')
            setTimeout(() => {
              registerParams ? navigate("/register" + (registerParams.queryString ? registerParams.queryString : ''), {state: registerParams}) : navigate('/home')
            }, 3000);
          }} className='landing-btn montserrat' style={{fontSize: "18px"}}>
            {t('Done')}
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default SuccessModal;