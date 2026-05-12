// src/ui/VideoModal.jsx
import { useEffect } from "react";
import { X } from "lucide-react";

const VideoModal = ({ isOpen, onClose = "dQw4w9WgXcQ" }) => {
  // Ngăn cuộn trang khi modal mở
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay mờ */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal container */}
      <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-primary transition-colors z-10"
        >
          <X size={32} />
        </button>
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/watch?v=dOk0WjGdTvs&list=RDyfgmzdjZwRs&index=22`}
          title="Video giới thiệu"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default VideoModal;
