import { createPortal } from "react-dom";

export default function Modal({isOpen, onClose, children}){
    if (!isOpen){
        return null;
    }
    return (
        createPortal(
            <div className="modal-overlay" onClick={onClose}>
            
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <button type="button" className="modal-close" onClick={onClose}>&times;</button>
                    {children}
                </div>
            </div> ,
            document.getElementById("modal-root")
        )
        
    )
}