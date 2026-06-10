import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{ position: "fixed", top: "20px", right: "20px", zIndex: 9999 }}
    >
      <div
        className={`alert alert-${
          type === "success" ? "success" : "danger"
        } alert-dismissible`}
      >
        {message}
        <button className="btn-close" onClick={onClose}></button>
      </div>
    </div>
  );
};

export default Toast;
