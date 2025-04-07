import React from "react";

const VoucherModal = ({ isOpen, setIsOpen, title, icon, children }) => {
  if (!isOpen) return null;

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="voucher-modal-overlay">
      <div className="voucher-modal">
        <div className="voucher-modal-content">
          <div>
            <img src={icon} alt="Icon" className="voucher-modal-image" />
          </div>

          <h2 className="voucher-modal-title">{title}</h2>

          <div style={{ width: "100%", padding: "1rem 0" }}>
            {children}
          </div>

          <button onClick={handleClose} className="voucher-modal-button">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoucherModal;