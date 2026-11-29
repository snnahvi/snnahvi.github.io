import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand, faMagnifyingGlassPlus, faXmark } from "@fortawesome/free-solid-svg-icons";

import "./ZoomableImage.css";

// An image on a project page that opens full size when clicked.
// Esc, the close button, or a click outside the image closes it.
// "node" comes from react-markdown and is not passed to the <img>.
// eslint-disable-next-line no-unused-vars
function ZoomableImage({ src, alt = "", node, ...rest }) {
    const dialogRef = useRef(null);
    const [actualSize, setActualSize] = useState(false);

    const open = () => {
        setActualSize(false);
        dialogRef.current.showModal();
        document.documentElement.classList.add("zoom-open");
    };

    const close = () => dialogRef.current.close();

    // Runs however the dialog closes (button, Esc, or click outside)
    const handleClose = () => document.documentElement.classList.remove("zoom-open");

    // A click on the dark area around the image closes it
    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget || event.target.classList.contains("zoom__stage")) close();
    };

    return (
        <>
            <button type="button" className="zoom" onClick={open} aria-label={alt ? `Enlarge image: ${alt}` : "Enlarge image"}>
                <img src={src} alt={alt} loading="lazy" {...rest} />
                <span className="zoom__hint" aria-hidden="true">
                    <FontAwesomeIcon icon={faMagnifyingGlassPlus} />
                </span>
            </button>

            {createPortal(
                <dialog ref={dialogRef} className="zoom__dialog" aria-label={alt || "Enlarged image"} onClose={handleClose} onClick={handleBackdropClick}>
                    <div className="zoom__toolbar">
                        <button type="button" className="zoom__button" onClick={() => setActualSize((value) => !value)} aria-pressed={actualSize}>
                            <FontAwesomeIcon icon={faExpand} />
                            <span>{actualSize ? "Fit to screen" : "Actual size"}</span>
                        </button>
                        <button type="button" className="zoom__button" onClick={close} aria-label="Close">
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    </div>

                    <div className={`zoom__stage${actualSize ? " zoom__stage--actual" : ""}`}>
                        <img className="zoom__full" src={src} alt={alt} />
                    </div>

                    {alt && <p className="zoom__caption">{alt}</p>}
                </dialog>,
                document.body,
            )}
        </>
    );
}

export default ZoomableImage;