import { Modal, Button } from "antd"
import blockerImg from '../assets/Group(8).png'

const ConstructionModal = ({ construction, setConstruction }) => {
  return (
    <Modal
      open={construction}
      cancelButtonProps={{ style: { display: 'none' } }}
      okButtonProps={{ style: { display: 'none' } }}
      centered
      closable={false}
    >
      <div style={{ display: 'grid', placeItems: 'center' }}>
        <img src={blockerImg} style={{ width: '90%' }} className="fit-contain" alt="" />
        <h1 className="mt-1">Coming Soon</h1>
        <p className="align-center px-2">We're working on something amazing that we can't wait to share with you. </p>
        <p>Check back soon for updates!</p>
        <Button onClick={() => setConstruction(false)} className='landing-btn m-0'>Close</Button>
      </div>
    </Modal>
  )
}

export default ConstructionModal