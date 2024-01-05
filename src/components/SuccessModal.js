import { Modal, Button } from "antd";
import successImg from '../assets/icons/Group 38257.png'

const SuccessModal = ({ success, setSuccess }) => {
  return (
    <div>
      <div className="modal-overlay"></div>
      <Modal
        open={success}
        okButtonProps={{ style: { display: 'none' } }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={successImg} className="pos-abs d-block" style={{ top: '-32%', left: '40%' }} alt="" />
          <h2 style={{ fontSize: '24px' }} className="mb-1 montserrat">Success!</h2>
          <p>Your account has been successfully registered.</p>
          <Button onClick={() => setSuccess(false)} className='landing-btn'>
            Done
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default SuccessModal;