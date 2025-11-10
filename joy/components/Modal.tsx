import React from 'react';
import { XIcon } from './Icons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onSave?: () => void;
  footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onSave, footer }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-card dark:bg-dark-card rounded-xl shadow-xl w-full max-w-md m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-border dark:border-dark-border flex justify-between items-center">
          <h2 className="text-lg font-bold text-text-primary dark:text-dark-text-primary">{title}</h2>
          <button
            onClick={onClose}
            className="text-text-secondary dark:text-dark-text-secondary hover:text-text-primary dark:hover:text-dark-text-primary"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">{children}</div>
        {footer !== undefined ? footer : (
          <div className="p-4 bg-gray-50 dark:bg-slate-900/50 border-t border-border dark:border-dark-border flex justify-end space-x-2 rounded-b-xl">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-border dark:border-dark-border rounded-lg text-sm font-semibold hover:bg-gray-100 dark:hover:bg-dark-border"
            >
              Cancel
            </button>
            {onSave && (
              <button onClick={onSave} className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90">
                Save
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;