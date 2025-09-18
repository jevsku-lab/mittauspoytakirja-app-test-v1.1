// Файл: app/components/ui/ConfirmDeleteModal.tsx
"use client";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
};

export default function ConfirmDeleteModal({ isOpen, onClose, onConfirm, title, message }: Props) {
  if (!isOpen) {
    return null;
  }

  return (
    // Фон
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      {/* Окно */}
      <div className="bg-white rounded-lg p-6 shadow-xl w-full max-w-md">
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <p className="mt-4 text-gray-600 whitespace-pre-wrap">{message}</p>
        
        {/* Кнопки */}
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-300"
          >
            Peruuta
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >
            Poista
          </button>
        </div>
      </div>
    </div>
  );
}