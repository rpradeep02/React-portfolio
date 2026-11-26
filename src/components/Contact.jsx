import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

// EmailJS public identifiers. Anyone can read them in the browser, so the
// protection has to come from the EmailJS dashboard, starting with a fixed
// "To" address in the template.
const EMAILJS_SERVICE_ID = "service_s3k5wf5";
const EMAILJS_TEMPLATE_ID = "template_nbw5fnd";
const EMAILJS_PUBLIC_KEY = "aN3uRg61lyhcj2fQp";

// Shown only if sending fails, so the visitor still has a way to reach me.
const FALLBACK_EMAIL = "rpradeep.kumar@outlook.com";

const MAX_LENGTH = {
  name: 100,
  email: 254,
  message: 2000,
};

// Hidden field that only bots fill in.
const HONEYPOT_FIELD = "contact_extra";

const EMPTY_FORM = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const containerRef = useRef(null);
  // The Earth (WebGL context + model download) waits until this is on screen.
  const inView = useInView(containerRef, { once: true });
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | "success" | "error" | "empty"

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
    setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    // Pretend it worked, so a bot learns nothing.
    if (e.currentTarget.elements.namedItem(HONEYPOT_FIELD).value) {
      setForm(EMPTY_FORM);
      setStatus("success");
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    // `required` still accepts a value made of spaces.
    if (!name || !email || !message) {
      setStatus("empty");
      return;
    }

    setLoading(true);
    setStatus(null);

    // No recipient here: the "To" address is fixed in the EmailJS template.
    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          to_name: "Pradeep",
          from_email: email,
          message,
        },
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          setForm(EMPTY_FORM);
          setStatus("success");
        },
        () => {
          setLoading(false);
          setStatus("error");
        }
      );
  };

  return (
    <>
      <div
        ref={containerRef}
        className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
      >
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
        >

          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact Me.</h3>

        <form
          onSubmit={handleSubmit}
          className='relative mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              required
              maxLength={MAX_LENGTH.name}
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="Example: temp-mail@gmail.com"
              required
              maxLength={MAX_LENGTH.email}
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Leave your message here'
              required
              maxLength={MAX_LENGTH.message}
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          {/* Honeypot: off screen and skipped by keyboard and screen readers. */}
          <div aria-hidden='true' className='absolute -left-[9999px] w-px h-px overflow-hidden'>
            <input
              type='text'
              name={HONEYPOT_FIELD}
              tabIndex={-1}
              autoComplete='off'
              defaultValue=''
            />
          </div>

          <div className='flex flex-col gap-4'>
            <button
              type='submit'
              disabled={loading}
              className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary'
            >
              {loading ? "Sending..." : "Send"}
            </button>

            <div role='status' aria-live='polite' className='font-medium'>
              {status === "success" && (
                <p className='text-green-400'>
                  Thank you. I will get back to you as soon as possible.
                </p>
              )}
              {status === "empty" && (
                <p className='text-red-400'>
                  Please fill in your name, email and message.
                </p>
              )}
              {status === "error" && (
                <p className='text-red-400 break-words'>
                  Your message was not sent. Please email me at{" "}
                  <a href={`mailto:${FALLBACK_EMAIL}`} className='underline'>
                    {FALLBACK_EMAIL}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </form>
        </motion.div>

        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className='earth-box xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
        >
          {inView && <EarthCanvas />}
      </motion.div>

      </div>
    </>
  )
}

export default SectionWrapper(Contact, "contact");
