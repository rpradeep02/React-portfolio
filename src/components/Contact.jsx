import { useRef, useState } from "react";
import { motion, useInView, useScroll } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import Section from "./Section";
import FormField from "./FormField";
import { profile } from "../constants";
import { slideIn } from "../utils/motion";

// EmailJS public identifiers. Anyone can read them in the browser, so the
// protection has to come from the EmailJS dashboard, starting with a fixed
// "To" address in the template.
const EMAILJS_SERVICE_ID = "service_s3k5wf5";
const EMAILJS_TEMPLATE_ID = "template_nbw5fnd";
const EMAILJS_PUBLIC_KEY = "aN3uRg61lyhcj2fQp";

const MAX_LENGTH = {
  name: 100,
  email: 254,
  message: 2000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Hidden field that only bots fill in.
const HONEYPOT_FIELD = "contact_extra";

const EMPTY_FORM = {
  name: "",
  email: "",
  message: "",
};

// One message per field that needs fixing, in the order of the form.
const findErrors = ({ name, email, message }) => {
  const errors = {};
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (!message) errors.message = "Please write a message.";
  return errors;
};

// Opens the visitor's email app with the message already in it, so nothing they
// typed is lost when sending fails.
const mailWith = ({ name, message }) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`Message from ${name.trim()}`)}&body=${encodeURIComponent(message.trim())}`;

const Contact = () => {
  const containerRef = useRef(null);
  // The Earth (WebGL context + model download) waits until this is nearly on screen.
  const inView = useInView(containerRef, { once: true, margin: "0px 0px 600px 0px" });
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "center center"] });
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | "success" | "error" | "invalid"

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
    setErrors({ ...errors, [name]: undefined });
    setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    const fields = e.currentTarget.elements;

    // Pretend it worked, so a bot learns nothing.
    if (fields.namedItem(HONEYPOT_FIELD).value) {
      setForm(EMPTY_FORM);
      setErrors({});
      setStatus("success");
      return;
    }

    // Trimmed, so a field made of spaces counts as empty.
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const found = findErrors({ name, email, message });
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      setStatus("invalid");
      fields.namedItem(firstInvalid).focus();
      return;
    }

    setLoading(true);
    setStatus(null);

    // to_email: the EmailJS template may take the recipient from here. Without it,
    // messages went nowhere. A "To" address fixed in the template wins over this.
    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          to_name: "Pradeep",
          to_email: profile.email,
          from_email: email,
          reply_to: email,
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
        (error) => {
          // EmailJS says what is wrong, such as a disconnected mailbox.
          console.error("contact form:", error?.status, error?.text);
          setLoading(false);
          setStatus("error");
        }
      );
  };

  return (
    <Section id='contact'>
      <div
        ref={containerRef}
        className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
      >
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className='flex-[0.75] panel p-8'
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h2 className={styles.sectionHeadText}>Contact Me.</h2>

          {/* noValidate: errors are shown next to each field instead of in
              browser pop-ups. */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className='relative mt-12 flex flex-col gap-8'
          >
            <FormField
              label='Your Name'
              type='text'
              name='name'
              autoComplete='name'
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="What's your good name?"
              maxLength={MAX_LENGTH.name}
            />
            <FormField
              label='Your email'
              type='email'
              name='email'
              autoComplete='email'
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              placeholder='Example: temp-mail@gmail.com'
              maxLength={MAX_LENGTH.email}
            />
            <FormField
              label='Your Message'
              multiline
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              error={errors.message}
              placeholder='Leave your message here'
              maxLength={MAX_LENGTH.message}
            />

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
                className='focus-ring bg-tertiary py-3 px-8 rounded-xl w-fit text-white font-bold shadow-md shadow-primary'
              >
                {loading ? "Sending..." : "Send"}
              </button>

              <div role='status' aria-live='polite' className='font-medium'>
                {status === "success" && (
                  <p className='text-green-400'>
                    Thank you. I will get back to you as soon as possible.
                  </p>
                )}
                {status === "invalid" && (
                  <p className='text-red-400'>Please check the fields marked above.</p>
                )}
                {status === "error" && (
                  <p className='text-red-400 break-words'>
                    Your message was not sent.{" "}
                    <a href={mailWith(form)} className='underline font-bold'>
                      Send it from your own email app
                    </a>
                    , or write to {profile.email}.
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
          {inView && <EarthCanvas progress={scrollYProgress} />}
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
