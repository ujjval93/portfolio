import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle, Loader, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ujjvalyadav746@gmail.com",
    href: "mailto:ujjvalyadav746@gmail.com",
    color: "#a855f7",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 73805 75685",
    href: "tel:+917380575685",
    color: "#06b6d4",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kolkata, India",
    href: null,
    color: "#f59e0b",
  },
];

const socials = [
  { icon: FaGithub,   href: "https://github.com/ujjvalyadav",       label: "GitHub",    color: "#fff"     },
  { icon: FaLinkedin, href: "https://linkedin.com/in/ujjvalyadav",   label: "LinkedIn",  color: "#0a66c2"  },
  { icon: FaWhatsapp, href: "https://wa.me/917380575685",            label: "WhatsApp",  color: "#25d366"  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden:   { opacity: 0, y: 24 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] } },
};

export default function Contact() {
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors]   = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [focused, setFocused] = useState("");

  const validate = (f) => {
    const errs = {};
    if (!f.name.trim())    errs.name    = "Name is required";
    if (!f.email.trim())   errs.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = "Invalid email address";
    if (!f.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...form, [name]: value });
      setErrors((er) => ({ ...er, [name]: errs[name] || "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setFocused("");
    const errs = validate(form);
    setErrors((er) => ({ ...er, [name]: errs[name] || "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await emailjs.send(
        "service_visl5zj",
        "template_3a3udl8",
        { name: form.name, email: form.email, subject: form.subject, message: form.message },
        "nuQs8HmXJAVktmazD"
      );
      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTouched({});
      setErrors({});
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      alert(err?.text || "Failed to send. Please try again.");
    }
    setLoading(false);
  };

  // Input field style — clearly visible in BOTH dark and light mode
  const getInputStyle = (field) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "14px",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.25s ease",
    background: focused === field
      ? "rgba(124,58,237,0.08)"
      : "rgba(124,58,237,0.04)",
    border: errors[field] && touched[field]
      ? "1.5px solid rgba(239,68,68,0.7)"
      : focused === field
        ? "1.5px solid rgba(168,85,247,0.7)"
        : "1.5px solid rgba(124,58,237,0.2)",
    color: "inherit",
    boxShadow: focused === field
      ? "0 0 0 4px rgba(168,85,247,0.12)"
      : "none",
  });

  return (
    <section id="contact" className="py-28 relative overflow-hidden">

      {/* Section divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(168,85,247,0.4), transparent)" }}
      />

      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)", color: "#a855f7" }}
          >
            Contact
          </span>
          <h2
            className="font-['Syne'] font-extrabold dark:text-white text-gray-900"
            style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}
          >
            Get In{" "}
            <span style={{
              background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Touch
            </span>
          </h2>
          <p className="dark:text-gray-400 text-gray-600 mt-4 max-w-lg mx-auto text-[15px]">
            Have a project in mind? Let's build something great together.
          </p>
        </motion.div>


        <div className="grid lg:grid-cols-2 gap-12 items-start">


          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
              <motion.div key={label} variants={itemVariants}>
                <motion.div
                  whileHover={{ x: 6, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass rounded-2xl p-5 flex items-center gap-4 group cursor-default"
                  style={{ border: `1px solid ${color}20` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>
                  <div>
                    <div className="text-xs font-medium mb-0.5 dark:text-gray-500 text-gray-500 uppercase tracking-widest">
                      {label}
                    </div>
                    {href ? (
                      <a href={href}
                        className="text-sm font-semibold dark:text-white text-gray-900 hover:text-purple-500 transition-colors duration-200">
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold dark:text-white text-gray-900">{value}</span>
                    )}
                  </div>
                  {/* Right accent dot */}
                  <div className="ml-auto w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                  />
                </motion.div>
              </motion.div>
            ))}

            
            <motion.div variants={itemVariants}>
              <div
                className="glass rounded-2xl p-6"
                style={{ border: "1px solid rgba(16,185,129,0.2)", background: "rgba(16,185,129,0.04)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400"
                    style={{ boxShadow: "0 0 8px #4ade80", animation: "pulse-glow 2s ease-in-out infinite" }}
                  />
                  <span className="text-sm font-semibold text-green-400">Available for work</span>
                </div>
                <p className="text-sm dark:text-gray-400 text-gray-600 leading-relaxed">
                  I'm currently open to freelance opportunities and full-time roles.
                  If you have a project or just want to say hi, my inbox is always open!
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-3 pt-2">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 bg-amber-500 rounded-2xl flex items-center justify-center transition-all duration-300"
                  style={{ background: "rgba(123,12,222,0.1)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <Icon size={18} style={{ color }} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="rounded-3xl p-7 md:p-9"
              style={{
                background: "rgba(124,58,237,0.04)",
                border: "1.5px solid rgba(124,58,237,0.15)",
                backdropFilter: "blur(20px)",
              }}
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-14 flex flex-col items-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    >
                      <CheckCircle size={64} className="text-green-400 mb-5"
                        style={{ filter: "drop-shadow(0 0 16px rgba(74,222,128,0.6))" }}
                      />
                    </motion.div>
                    <h3 className="font-['Syne'] font-bold text-2xl dark:text-white text-gray-900 mb-2">
                      Message Sent! 
                    </h3>
                    <p className="text-sm dark:text-gray-400 text-gray-600">
                      Thanks for reaching out. I'll get back to you soon!
                    </p>
                  </motion.div>
                ) : (
      
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 dark:text-gray-400 text-gray-600 tracking-wide">
                          Your Name *
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          onFocus={() => setFocused("name")}
                          onBlur={handleBlur}
                          placeholder="Name"
                          style={getInputStyle("name")}
                          className="dark:placeholder-gray-600 placeholder-gray-400"
                        />
                        <AnimatePresence>
                          {errors.name && touched.name && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="flex items-center gap-1 mt-1.5 text-xs text-red-400"
                            >
                              <AlertCircle size={11} /> {errors.name}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 dark:text-gray-400 text-gray-600 tracking-wide">
                          Your Email *
                        </label>
                        <input
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          onFocus={() => setFocused("email")}
                          onBlur={handleBlur}
                          placeholder="Email"
                          style={getInputStyle("email")}
                          className="dark:placeholder-gray-600 placeholder-gray-400"
                        />
                        <AnimatePresence>
                          {errors.email && touched.email && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="flex items-center gap-1 mt-1.5 text-xs text-red-400"
                            >
                              <AlertCircle size={11} /> {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 dark:text-gray-400 text-gray-600 tracking-wide">
                        Subject
                        <span className="font-normal opacity-60 ml-1">(optional)</span>
                      </label>
                      <input
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        onFocus={() => setFocused("subject")}
                        onBlur={() => setFocused("")}
                        placeholder="Project inquiry, collaboration..."
                        style={getInputStyle("subject")}
                        className="dark:placeholder-gray-600 placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 dark:text-gray-400 text-gray-600 tracking-wide">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        onFocus={() => setFocused("message")}
                        onBlur={handleBlur}
                        placeholder="Write your massage..."
                        rows={5}
                        style={{ ...getInputStyle("message"), resize: "none" }}
                        className="dark:placeholder-gray-600 placeholder-gray-400"
                      />
                      <AnimatePresence>
                        {errors.message && touched.message && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="flex items-center gap-1 mt-1.5 text-xs text-red-400"
                          >
                            <AlertCircle size={11} /> {errors.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={!loading ? { scale: 1.02, y: -2 } : {}}
                      whileTap={!loading ? { scale: 0.97 } : {}}
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-semibold text-sm text-white tracking-wide mt-1"
                      style={{
                        background: loading
                          ? "rgba(124,58,237,0.5)"
                          : "linear-gradient(135deg, #7c3aed, #a855f7)",
                        boxShadow: loading ? "none" : "0 8px 32px rgba(124,58,237,0.45)",
                        cursor: loading ? "not-allowed" : "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}