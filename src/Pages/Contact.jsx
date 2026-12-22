import React, { useState } from "react";
import emailjs from '@emailjs/browser'
const MailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const MessageCircleIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
  </svg>
);

const InstagramIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
  </svg>
);

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");
  const [dialog, setDialog] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  async function handleEmail(e) {
      e.preventDefault();
      if (isSending) return;
      setIsSending(true);
      setEmailStatus("");
      const templateParams = {
        name: formData.name,
        from_name: formData.name,
        email: formData.email,
        to_email: formData.email,
        reply_to: formData.email,
        address: formData.address,
        message: formData.message
      };
      try {
        const result = await emailjs.send(
          'service_p8qmhun',
          'template_gwvcohw',
          templateParams,
          { publicKey: 'tVivFRpR0FuVYR9pu' }
        );
        console.info('EmailJS sent successfully:', result.status, result.text);

        try {
          const autoReplyResult = await emailjs.send(
            'service_p8qmhun',
            'template_tropw9e',
            templateParams,
            { publicKey: 'tVivFRpR0FuVYR9pu' }
          );
          console.info('EmailJS auto-reply sent successfully:', autoReplyResult.status, autoReplyResult.text);
          setDialog({
            title: "Enquiry sent",
            message: "Your enquiry was sent successfully. A confirmation email is on its way.",
          });
        } catch (error) {
          console.error('EmailJS auto-reply failed:', error);
          setDialog({
            title: "Enquiry sent",
            message: "Your enquiry was sent successfully, but the confirmation email could not be sent.",
          });
        }

        setFormData({ name: "", email: "", address: "", message: "" });
      } catch (error) {
        console.error('EmailJS failed to send the enquiry:', error);
        setEmailStatus("We couldn't send your enquiry. Please try again or contact us on WhatsApp.");
      } finally {
        setIsSending(false);
      }

  }
  const handleWhatsApp = () => {
    const { name, email, address, message } = formData;

    const whatsappMessage = `
Hello Kusum!

I would like to make an enquiry.

Name: ${name}
Email: ${email}
Address: ${address}

Message:
${message}
    `;

    const phoneNumber = "919325475923";

    const whatsappWindow = window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );
    setDialog({
      title: whatsappWindow ? "WhatsApp opened" : "Allow WhatsApp to open",
      message: whatsappWindow
        ? "Your enquiry is ready in WhatsApp. Tap Send there to complete it."
        : "Your browser blocked the WhatsApp window. Allow pop-ups and try again.",
    });
  };

  return (
    <section className="bg-[#FAF5E9] py-20 px-5">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#AD9256] tracking-[4px] uppercase text-xs mb-4">
            Get In Touch
          </p>

          <h2 className="font-serif text-4xl md:text-5xl text-[#641C23] mb-4">
            Let's Connect
          </h2>

          <p className="text-gray-600 text-sm">
            Have a question? Send us your enquiry.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleEmail}
          className="bg-white p-7 md:p-12 shadow-lg space-y-7"
        >

          {/* Name */}
          <div>
            <label className="block text-[#641C23] text-sm mb-2">
              Your Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full border border-[#AD9256]/40 px-4 py-3 outline-none focus:border-[#641C23] text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#641C23] text-sm mb-2">
              Your Email *
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              required
              className="w-full border border-[#AD9256]/40 px-4 py-3 outline-none focus:border-[#641C23] text-sm"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-[#641C23] text-sm mb-2">
              Your Address *
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
              rows="2"
              required
              className="w-full border border-[#AD9256]/40 px-4 py-3 outline-none focus:border-[#641C23] text-sm resize-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-[#641C23] text-sm mb-2">
              Your Message *
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your enquiry here..."
              rows="5"
              required
              className="w-full border border-[#AD9256]/40 px-4 py-3 outline-none focus:border-[#641C23] text-sm resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-3">

            <button
              type="submit"
              disabled={isSending}
              className="flex-1 flex justify-center items-center gap-3 bg-[#641C23] text-white py-4 text-sm tracking-wider uppercase hover:bg-[#AD9256] transition"
            >
              <MailIcon />
              {isSending ? "Sending..." : "Send Email"}
            </button>

            {/* WhatsApp */}
            <button
              type="button"
              onClick={handleWhatsApp}
              disabled={
                !formData.name ||
                !formData.email ||
                !formData.address ||
                !formData.message
              }
              className="flex-1 flex justify-center items-center gap-3 bg-[#AD9256] text-white py-4 text-sm tracking-wider uppercase hover:bg-[#641C23] transition disabled:opacity-50"
            >
              <MessageCircleIcon />
              WhatsApp Enquiry
            </button>

            <a
              href="https://www.instagram.com/kusum.official01/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex justify-center items-center gap-3 bg-[#EAD9D7] text-[#641C23] py-4 text-sm tracking-wider uppercase hover:bg-[#AD9256] hover:text-white transition"
            >
              <InstagramIcon />
              Instagram
            </a>

          </div>

          {emailStatus && (
            <p role="status" aria-live="polite" className="text-sm text-[#641C23]">
              {emailStatus}
            </p>
          )}

        </form>
      </div>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5" onClick={() => setDialog(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className="w-full max-w-md bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="contact-dialog-title" className="mb-3 font-serif text-2xl text-[#641C23]">
              {dialog.title}
            </h3>
            <p className="mb-6 text-sm leading-6 text-gray-600">{dialog.message}</p>
            <button
              type="button"
              onClick={() => setDialog(null)}
              className="bg-[#641C23] px-6 py-3 text-sm uppercase tracking-wider text-white hover:bg-[#AD9256]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact
