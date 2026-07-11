import React from "react";
import profileImg from "../cv/Md_Asadul_Islam_Asad_CV.pdf";

export default function FloatingBar() {


  function downloadCV() {
  fetch(profileImg)
    .then((response) => response.blob())
    .then((blob) => {
      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        "Md_Asadul_Islam_Asad_CV.pdf"
      );
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url); // cleanup
    })
    .catch((err) => console.error("Download failed:", err));
}


  return (
    <div className="floating-actions">
     
      <button onClick={downloadCV}
        className="floating-action cv-action"
        aria-label="Download CV"
      >
        <span className="floating-icon">↓</span>
        <span className="floating-label">Download CV</span>
      </button>
    </div>
  );
}