import { useState } from "react";

function SendMatchModal({
  isOpen,
  onClose,
  matchName,
}) {
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setSent(true);

    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-[400px]">

        {!sent ? (
          <>
            <h2 className="text-xl font-bold">
              Send Match
            </h2>

            <p className="mt-3">
              Send <strong>{matchName}</strong> as a
              potential match?
            </p>

            <div className="flex gap-3 mt-6 justify-end">

              <button
                onClick={onClose}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirm}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Confirm
              </button>

            </div>
          </>
        ) : (
          <div className="text-center">

            <div className="text-5xl mb-3">
              ✅
            </div>

            <h2 className="text-xl font-bold text-green-600">
              Match Sent Successfully
            </h2>

            <p className="text-gray-500 mt-2">
              Match has been shared with the customer.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default SendMatchModal;