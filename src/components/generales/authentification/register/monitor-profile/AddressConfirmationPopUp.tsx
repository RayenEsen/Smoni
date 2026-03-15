import { X } from "lucide-react";
import congrat_hand_icon from "@assets/authentification/congrat_hand_icon.svg";

type RegisterConfirmationProps = {
  onClose: () => void;
};

const AddressConfirmationPopUp = ({ onClose }: RegisterConfirmationProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[500px] rounded-[12px] border-[1px] bg-white p-8 text-center shadow-lg"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <img
            src={congrat_hand_icon}
            alt="Congrat hand icon"
            className="w-[48px] h-auto object-contain"
          />

          <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-black leading-tight">
            Votre adresse e-mail a bien été confirmée !
          </h3>
        </div>

        {/* Message */}
        <p className="text-black text-[16px] sm:text-[18px] mb-4 leading-[1.6]">
          Votre compte est maintenant en attente de validation.
          <br />
          Nous vous notifierons dès qu’il sera actif.
        </p>
      </div>
    </div>
  );
};

export default AddressConfirmationPopUp;
