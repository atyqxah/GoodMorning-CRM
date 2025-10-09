const RedeemRewardModal = ({
  isMaxRedeemed,
  isRedeemable,
  onClose = () => {},
  onConfirm,
  isLoading,
}) => {

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        padding: "0 32px",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <p
            style={{ fontWeight: "bold", color: "#fe5000" }}
            className="font-bold text-xl text-[#00257a]"
          >
            Redeem Reward?
          </p>
          <p style={{ fontSize: "14px", textAlign: "center" }}>
            Are you sure you want to redeem this reward? Your points will be
            deducted once details confirmation are done.
          </p>
          <p style={{ fontSize: "14px", textAlign: "center", color: "red" }}>
            {isRedeemable && !isMaxRedeemed ? "**Once redeemed, items and e-vouchers cannot be canceled, returned, or exchanged for points." : isMaxRedeemed ? "You have redeemed a maximum of 3 rewards this month":"You don't have enough points to redeem this reward."}
          </p>
          <div style={{ display: "flex", gap: "8px", width: "100%" }}>
            <button
              style={{
                cursor: `${!isRedeemable || isMaxRedeemed || isLoading ? "not-allowed" : "pointer"}`,
                padding: "8px 16px",
                width: "100%",
                borderRadius: "16px",
                outline: "none",
                border: "none",
                backgroundColor: `${isRedeemable && !isMaxRedeemed && !isLoading ? "#FF5000" : "#C4C4C4"}`,
                color: "white",
                fontWeight: "bold",
              }}
                disabled={!isRedeemable || isMaxRedeemed || isLoading}
              onClick={async () => await onConfirm()}
            >
              {isLoading ? "Submitting..." : "Confirm"}
            </button>
            <button
              style={{
                cursor: "pointer",
                padding: "8px 16px",
                width: "100%",
                borderRadius: "16px",
                outline: "none",
                border: "1px solid #FF5000",
                backgroundColor: "white",
                color: "#FF5000",
                fontWeight: "bold",
              }}
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedeemRewardModal;
