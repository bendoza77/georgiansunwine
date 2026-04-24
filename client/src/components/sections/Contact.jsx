import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSiteData } from "../../context/SiteDataContext";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";
import { cn } from "../../utils/cn";

function ContactCard({ icon: Icon, label, value, href }) {
  const inner = (
    <div className="flex items-start gap-4 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-primary-300 dark:hover:border-primary-700/50 transition-colors duration-200">
      <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-primary-700 dark:text-primary-400" />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1">{label}</p>
        <p className="text-stone-800 dark:text-stone-200 text-sm leading-snug">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{inner}</a> : inner;
}

export function Contact() {
  const { t } = useTranslation();
  const { siteData } = useSiteData();
  const { contact } = siteData;

  const subjectOptions = t("contact.subjectOptions", { returnObjects: true });

  const empty = { name: "", phone: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = t("contact.form.nameRequired");
    if (!form.phone.trim()) e.phone = t("contact.form.phoneRequired");
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) e.phone = t("contact.form.phoneInvalid");
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t("contact.form.emailInvalid");
    if (!form.subject) e.subject = t("contact.form.subjectRequired");
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus("sending");
    setTimeout(() => setStatus("success"), 1400);
  };

  const inputClass = (hasErr) => cn(
    "px-4 py-3 rounded-xl border bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100",
    "placeholder:text-stone-300 dark:placeholder:text-stone-600 text-sm",
    "focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-500 transition-all",
    hasErr ? "border-red-400 dark:border-red-600" : "border-stone-200 dark:border-stone-700"
  );

  const contactCards = [
    { icon: Phone, label: t("contact.labels.phone"), value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: t("contact.labels.email"), value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: t("contact.labels.address"), value: contact.address },
    { icon: Clock, label: t("contact.labels.hours"), value: contact.hours },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-12 lg:mb-16">
          <SectionTitle
            eyebrow={t("contact.eyebrow")}
            title={t("contact.title")}
            highlight={t("contact.titleHighlight")}
            description={t("contact.description")}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contactCards.map(({ icon, label, value, href }) => (
              <ContactCard key={label} icon={icon} label={label} value={value} href={href} />
            ))}
            <div className="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-800 h-44 flex items-center justify-center mt-2">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-stone-400 dark:text-stone-500 mx-auto mb-2" />
                <p className="text-sm text-stone-500 dark:text-stone-400">{t("contact.mapAddress1")}</p>
                <p className="text-xs text-stone-400 dark:text-stone-500">{t("contact.mapAddress2")}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 p-7 sm:p-8">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                  <h3 className="font-display text-2xl font-light text-stone-900 dark:text-stone-100">
                    {t("contact.form.successTitle")}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm">{t("contact.form.successDesc")}</p>
                  <button
                    onClick={() => { setStatus("idle"); setForm(empty); }}
                    className="text-primary-600 dark:text-primary-400 text-sm hover:underline cursor-pointer"
                  >
                    {t("contact.form.successLink")}
                  </button>
                </div>
              ) : status === "error" ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <AlertCircle className="w-14 h-14 text-red-400" />
                  <h3 className="font-display text-2xl font-light text-stone-900 dark:text-stone-100">
                    {t("contact.form.errorTitle")}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm">{t("contact.form.errorDesc")}</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-primary-600 dark:text-primary-400 text-sm hover:underline cursor-pointer"
                  >
                    {t("contact.form.errorRetry")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                        {t("contact.form.name")}<span className="text-primary-500 ml-0.5">*</span>
                      </label>
                      <input
                        type="text" value={form.name} onChange={set("name")}
                        placeholder={t("contact.form.namePlaceholder")}
                        className={inputClass(errors.name)}
                      />
                      {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                        {t("contact.form.phone")}<span className="text-primary-500 ml-0.5">*</span>
                      </label>
                      <input
                        type="tel" value={form.phone} onChange={set("phone")}
                        placeholder={t("contact.form.phonePlaceholder")}
                        className={inputClass(errors.phone)}
                      />
                      {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      {t("contact.form.email")}
                    </label>
                    <input
                      type="email" value={form.email} onChange={set("email")}
                      placeholder={t("contact.form.emailPlaceholder")}
                      className={inputClass(errors.email)}
                    />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      {t("contact.form.subject")}<span className="text-primary-500 ml-0.5">*</span>
                    </label>
                    <select
                      value={form.subject} onChange={set("subject")}
                      className={inputClass(errors.subject)}
                    >
                      <option value="">{t("contact.form.subjectDefault")}</option>
                      {Array.isArray(subjectOptions) && subjectOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.subject && <p className="text-red-500 text-xs">{errors.subject}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      {t("contact.form.message")}{" "}
                      <span className="text-stone-400 text-xs font-normal">{t("contact.form.messageOptional")}</span>
                    </label>
                    <textarea
                      value={form.message} onChange={set("message")}
                      placeholder={t("contact.form.messagePlaceholder")}
                      rows={4}
                      className="px-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-300 dark:placeholder:text-stone-600 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-500 transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === "sending"}
                    className="w-full gap-2 mt-1"
                  >
                    {status === "sending"
                      ? t("contact.form.sending")
                      : <>{t("contact.form.sendBtn")} <Send className="w-4 h-4" /></>
                    }
                  </Button>

                  <p className="text-center text-stone-400 dark:text-stone-500 text-xs">
                    {t("contact.form.privacy")}
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
