import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

import { useLocale } from '@/content/localize';

export default function Modal({
    title,
    children,
    onClose,
    className = '',
}: {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
    className?: string;
}) {
    const { localize } = useLocale();

    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);
    return localize(
        <dialog
            ref={ref}
            className={`modal ${className}`}
            aria-label={title}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <div className="modal-header">
                <h2>{title}</h2>
                <button className="icon-button" onClick={onClose} aria-label="Close dialog">
                    <X size={19} />
                </button>
            </div>
            {children}
        </dialog>,
    );
}
