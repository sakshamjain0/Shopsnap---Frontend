import { useState } from "react";
import PropTypes from "prop-types";
import { FaTruck, FaSpinner } from "react-icons/fa";
import toast from "react-hot-toast";

const CODPayment = ({ orderId, amount, onSuccess, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsProcessing(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8000/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderId,
          paymentMethod: "cod", // Cash on Delivery
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Order placed successfully!");
        onSuccess(data.orderId);
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Order error:", error);
      toast.error("Something went wrong. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Cash on Delivery
        </h3>
        <p className="text-gray-700 mb-6">
          Amount to pay: <span className="font-bold">${amount.toFixed(2)}</span>
        </p>

        <div className="flex gap-3 justify-center">
          <button
            type="submit"
            disabled={isProcessing}
            className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <FaSpinner className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <FaTruck className="w-4 h-4" />
                Place Order
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isProcessing}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

CODPayment.propTypes = {
  orderId: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  onSuccess: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default CODPayment;
