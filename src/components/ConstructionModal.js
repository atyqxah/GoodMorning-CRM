import { Modal, Button } from "antd"
import blockerImg from '../assets/Group(8).png'
import { useTranslation } from "react-i18next"

const ConstructionModal = ({ construction, setConstruction }) => {
  const { t } = useTranslation()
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
        <h1 className="mt-1 montserrat" style={{fontSize: "24px"}}>{t('Coming Soon')}</h1>
        <p className="align-center px-2 montserrat-14">{t("workingOn")} </p>
        <p className="montserrat-14">{t('Check Back')}</p>
        <Button onClick={() => setConstruction(false)} className='landing-btn m-0 montserrat' style={{fontSize: "18px"}}>{t('Close')}</Button>
      </div>
    </Modal>
  )
}

export default ConstructionModal