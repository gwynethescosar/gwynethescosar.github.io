import { useState, useEffect, useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";
import emailjs from "@emailjs/browser";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Track previous isOpen state to detect when it changes
  const prevIsOpen = useRef(isOpen);

  // ✅ Reset status immediately when isOpen changes from false to true
  useEffect(() => {
    if (isOpen && !prevIsOpen.current) {
      // Modal is opening — reset immediately
      setStatus("idle");
      setStatusMessage("");
      setFormData({ name: "", email: "", message: "" });
    }
    prevIsOpen.current = isOpen;
  }, [isOpen]);

  const checkRateLimit = () => {
    const lastSent = localStorage.getItem("lastEmailSent");
    const now = Date.now();
    if (lastSent && now - parseInt(lastSent) < 3600000) {
      const minutesLeft = Math.ceil(
        (3600000 - (now - parseInt(lastSent))) / 60000,
      );
      setStatusMessage(
        `Please wait ${minutesLeft} minute(s) before sending another message.`,
      );
      setStatus("error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage("Please fill in all fields.");
      setStatus("error");
      return;
    }

    if (!checkRateLimit()) return;

    setStatus("sending");
    setStatusMessage("");

    try {
      await emailjs.send(
        "service_3jhmtb7",
        "template_u46znxs",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          email: "hannahescosar@gmail.com",
        },
        "Vtbfe6pS0DgyZJArd",
      );

      setStatus("success");
      setStatusMessage("");
      localStorage.setItem("lastEmailSent", String(Date.now()));
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setStatusMessage("Failed to send. Please try again later.");
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div
        className={`relative bg-[#1a1430] border border-white/20 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl transition-all duration-200 ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-[#656464] hover:text-white transition-colors text-xl"
        >
          ✕
        </button>

        {status === "success" ? (
          <div className="text-center py-6">
            <div className="flex justify-center mb-4 text-green-400">
              <FaCheckCircle size={48} />
            </div>
            <h3 className="text-2xl font-['Playfair_Display'] text-white mb-3">
              Message Sent
            </h3>
            <p className="text-[#cbc1ed] text-sm mb-2">
              Thanks for reaching out!
            </p>
            <p className="text-[#cbc1ed] text-sm">
              I'll get back to you as soon as possible.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 text-white text-xs tracking-[0.1em] uppercase rounded-sm transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-['Playfair_Display'] text-white mb-2">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[#cbc1ed] text-xs uppercase tracking-[0.1em] mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white placeholder-[#656464] focus:outline-none focus:border-[#6c5ce7] transition-colors"
                  placeholder="Your name"
                  disabled={status === "sending"}
                />
              </div>

              <div>
                <label className="block text-[#cbc1ed] text-xs uppercase tracking-[0.1em] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white placeholder-[#656464] focus:outline-none focus:border-[#6c5ce7] transition-colors"
                  placeholder="your@email.com"
                  disabled={status === "sending"}
                />
              </div>

              <div>
                <label className="block text-[#cbc1ed] text-xs uppercase tracking-[0.1em] mb-1">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2 text-white placeholder-[#656464] focus:outline-none focus:border-[#6c5ce7] transition-colors resize-none"
                  placeholder="Your message..."
                  disabled={status === "sending"}
                />
              </div>

              {statusMessage && (
                <p
                  className={`text-sm ${status === "error" ? "text-red-400" : "text-yellow-400"}`}
                >
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={`w-full py-3 px-6 bg-gradient-to-r from-[#6c5ce7] to-[#4a3f9e] text-white text-xs tracking-[0.1em] uppercase rounded-sm transition-all ${
                  status === "sending"
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:translate-y-[-2px] hover:shadow-[0_10px_20px_-10px_rgba(230,230,250,0.3)]"
                }`}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
