import { Modal, Button } from "antd";
import successImg from '../assets/icons/Group 38257.png'
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SuccessModal = ({ success, setSuccess, message }) => {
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
          <p>{message}</p>
          <Button onClick={() => {
            setSuccess(false);
            navigate('/home')
            setTimeout(() => {
              navigate('/home')
            }, 3000);
          }} className='landing-btn'>
            {t('Done')}
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default SuccessModal;