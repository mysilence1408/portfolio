"use client";
import React, { useRef, useState } from "react";
import { LiaArrowRightSolid } from "react-icons/lia";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

const ContactForm = () => {
  const form = useRef();
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSuccess = () => {
    toast.success("Message Sent Successfully", {
      duration: 3000,
      style: {
        borderRadius: "10px",
        background: "white",
        color: "black",
      },
    });
  };

  const handleError = () => {
    toast.error("Message Not Sent", {
      duration: 3000,
      style: {
        borderRadius: "10px",
        background: "white",
        color: "black",
      },
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_89iq8zq", "template_ib54qri", form.current, {
        publicKey: "BQrUDwxhUXQQBkfuE",
      })
      .then(
        (result) => {
          setSuccess(true);
          e.target.reset();
          handleSuccess();
        },
        (error) => {
          setError(true);
          handleError();
        }
      );
  };
  return (
    <div className="px-8 md:px-16 lg:px-28 py-52">
      <motion.div
        initial={{ borderColor: "hsl(340, 82%, 47%)" }}
        animate={{
          borderColor: ["hsl(340, 82%, 47%)", "hsl(240, 100%, 50%)"],
          transition: {
            duration: 4,
            ease: "linear",
            repeat: Infinity,
            repeatType: "mirror",
          },
        }}
        className=" flex flex-col gap-32 h-auto w-full justify-center max-w-7xl mx-auto rounded-lg py-16 px-4 lg:px-8 border-2"
      >
        <div className=" text-white flex flex-col gap-8 text-center">
          <h3 className=" text-4xl xl:text-5xl 2xl:text-6xl font-bold uppercase">
            Send a Message
          </h3>
          <p className=" text-lg 2xl:text-xl">
            Please fill out the form below, and {"I’ll"} get back to you soon.
          </p>
        </div>
        <div>
          <form
            ref={form}
            onSubmit={sendEmail}
            className=" flex flex-col gap-16"
          >
            <div className=" flex flex-col lg:flex-row gap-4 justify-center items-center lg:items-stretch">
              <div className="flex flex-col gap-4 w-full lg:w-1/2  ">
                <input
                  required
                  type="text"
                  placeholder="Your first name*"
                  name="first_name"
                  className=" bg-black border-[1px] border-zinc-500 rounded-lg py-5 px-2 outline-none text-white focus:border-white placeholder-white"
                />
                <input
                  required
                  type="text"
                  placeholder="Your last name*"
                  name="last_name"
                  className=" bg-black border-[1px] border-zinc-500 rounded-lg py-5 px-2 outline-none text-white focus:border-white placeholder-white"
                />
                <input
                  required
                  type="text"
                  placeholder="Your email address*"
                  name="user_email"
                  className=" bg-black border-[1px] border-zinc-500 rounded-lg py-5 px-2 outline-none text-white focus:border-white placeholder-white"
                />
              </div>
              <div className=" w-full lg:w-1/2">
                <textarea
                  required
                  cols={30}
                  rows={7}
                  placeholder="Your message*"
                  name="message"
                  className=" h-full w-full bg-black border-[1px] border-zinc-500 rounded-lg py-5 px-2 outline-none text-white focus:border-white placeholder-white"
                ></textarea>
              </div>
            </div>
            <div className=" bg-[#D91656] lg:hover:bg-white transition duration-500 w-fit flex items-start self-center gap-2 py-4 px-5 group cursor-pointer">
              <button className=" text-xl">Send Message</button>
              <div className=" lg:group-hover:translate-x-2 transition duration-500">
                <LiaArrowRightSolid size={30} />
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactForm;
