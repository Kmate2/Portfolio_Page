import React, { useState } from "react";
import Title from "../layouts/Title";
import ContactLeft from "./ContactLeft";
import emailjs from "emailjs-com";

const Contact = () => {
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [formData, setFormData] = useState({
    user_name: "",
    phone_number: "",
    user_email: "",
    subject: "",
    message: "",
  });

  const emailValidation = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,})+$/);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setErrMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.user_name.trim()) {
      setErrMsg("Username is required!");
      return;
    }
    if (!formData.phone_number.trim()) {
      setErrMsg("Phone number is required!");
      return;
    }
    if (!formData.user_email.trim()) {
      setErrMsg("Please provide your Email!");
      return;
    }
    if (!emailValidation(formData.user_email)) {
      setErrMsg("Please provide a valid Email!");
      return;
    }
    if (!formData.subject.trim()) {
      setErrMsg("Please provide a Subject!");
      return;
    }
    if (!formData.message.trim()) {
      setErrMsg("Message is required!");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: formData.user_name,
          phone_number: formData.phone_number,
          subject: formData.subject,
          user_email: formData.user_email,
          reply_to: formData.user_email, 
          message: formData.message,
        },
        publicKey
      );

      console.log("Email sent successfully!", response);
      setSuccessMsg(
        `Thank you, ${formData.user_name}! Your message has been sent successfully.`
      );
      setErrMsg("");

      setFormData({
        user_name: "",
        phone_number: "",
        user_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Failed to send the email:", error);
      setErrMsg(
        "Sorry, something went wrong while sending. You can also email me directly at kerekes3mate@gmail.com."
      );
      setSuccessMsg("");
    }
  };

  const getOutlineClass = (message) =>
    errMsg.includes(message) ? "outline-inputColor" : "";

  return (
    <section
      id="contact"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title title="CONTACT" des="Lets Connect " />
      </div>

      <div className="w-full">
        <div className="w-full h-auto flex flex-col lgl:flex-row justify-between">
          <ContactLeft />

          <div className="w-full lgl:w-[60%] h-full py-10 bg-gradient-to-r from-[#1e2024] to-[#23272b] flex flex-col gap-8 p-4 lgl:p-8 rounded-lg shadow-shadowOne">
            {errMsg && (
              <p className="py-3 bg-gradient-to-r from-[#1e2024] to-[#23272b] shadow-shadowOne text-center text-orange-500 text-base tracking-wide animate-bounce">
                {errMsg}
              </p>
            )}
            {successMsg && (
              <p className="py-3 bg-gradient-to-r from-[#1e2024] to-[#23272b] shadow-shadowOne text-center text-green-500 text-base tracking-wide animate-bounce">
                {successMsg}
              </p>
            )}

            <form
              className="w-full flex flex-col gap-4 lgl:gap-6 py-2 lgl:py-5"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="w-full flex flex-col lgl:flex-row gap-10">
                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label
                    className="text-sm text-gray-400 uppercase tracking-wide"
                    htmlFor="user_name"
                  >
                    Your name
                  </label>
                  <input
                    id="user_name"
                    onChange={handleChange}
                    name="user_name"
                    value={formData.user_name}
                    className={`${getOutlineClass(
                      "Username is required!"
                    )} contactInput`}
                    type="text"
                    autoComplete="name"
                  />
                </div>

                <div className="w-full lgl:w-1/2 flex flex-col gap-4">
                  <label
                    className="text-sm text-gray-400 uppercase tracking-wide"
                    htmlFor="phone_number"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone_number"
                    onChange={handleChange}
                    name="phone_number"
                    value={formData.phone_number}
                    className={`${getOutlineClass(
                      "Phone number is required!"
                    )} contactInput`}
                    type="tel"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <label
                  className="text-sm text-gray-400 uppercase tracking-wide"
                  htmlFor="user_email"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  onChange={handleChange}
                  name="user_email"
                  value={formData.user_email}
                  className={`${getOutlineClass("Email")} contactInput`}
                  type="email"
                  autoComplete="email"
                />
              </div>

              <div className="flex flex-col gap-4">
                <label
                  className="text-sm text-gray-400 uppercase tracking-wide"
                  htmlFor="subject"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  onChange={handleChange}
                  name="subject"
                  value={formData.subject}
                  className={`${getOutlineClass("Subject")} contactInput`}
                  type="text"
                />
              </div>

              <div className="flex flex-col gap-4">
                <label
                  className="text-sm text-gray-400 uppercase tracking-wide"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  onChange={handleChange}
                  name="message"
                  value={formData.message}
                  className={`${getOutlineClass(
                    "Message is required!"
                  )} contactTextArea`}
                  rows="8"
                ></textarea>
              </div>

              <div className="w-full">
                <button
                  type="submit"
                  className="w-full h-12 bg-[#141518] rounded-lg text-base text-gray-400 tracking-wider uppercase hover:text-white duration-300 hover:border-[1px] hover:border-designColor border-transparent focus:outline-none focus:ring-2 focus:ring-designColor"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
