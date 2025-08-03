type ConfirmModalProps = {
  exerciseName: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmModal({ exerciseName, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-xs px-5">
      <div className="bg-white p-4 rounded shadow-lg">
        <h2 className="text-lg font-bold mb-2">Confirm exercise</h2>
        <p className="mb-4">Did you train "{exerciseName}" today?</p>
        <div className="flex justify-end space-x-2">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onCancel}>Cancel</button>
          <button className="px-4 py-2 bg-yellow-400 rounded" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
}