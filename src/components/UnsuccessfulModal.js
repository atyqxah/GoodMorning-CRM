import { Modal, Button } from "antd";
import failImg from '../assets/icons/Group 38257(1).png'

const UnsuccessModal = ({ unsuccess, setUnsuccess }) => {
  console.log(setUnsuccess)
  return (
    <div>
      <div className="modal-overlay"></div>
      <Modal
        open={unsuccess}
        okButtonProps={{ style: { display: 'none' } }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={false}
        centered
      >
        <div className="align-center pos-rel pt-2">
          <img src={failImg} className="pos-abs d-block" style={{ top: '-32%', left: '40%' }} alt="" />
          <h2 style={{ fontSize: '24px' }} className="mb-1 montserrat">Unsuccessful</h2>
          <p>This email is already registered. Please use a different email.</p>
          <Button onClick={() => setUnsuccess(false)} className='landing-btn'>
            Done
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default UnsuccessModal;