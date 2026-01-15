import React, { useState } from "react";
import { getConfigData } from "../data/configReader";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const configData = getConfigData(); // contient ton email
  const [formData, setFormData] = useState({
    from_name: "",
    reply_to: "",
    message: ""
  });
  const [buttonText, setButtonText] = useState("Envoyer & Copier Email");

  // Met à jour le state quand l'utilisateur tape dans les inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Envoie l'email via EmailJS et copie ton email
  const handleSubmit = (e) => {
    e.preventDefault();

    // Copier ton email dans le presse-papier
    navigator.clipboard.writeText(configData.email)
      .then(() => setButtonText("Email copié !"))
      .catch(err => console.error("Erreur copie :", err));

    // Paramètres pour EmailJS
    const templateParams = {
      from_name: formData.from_name,
      reply_to: formData.reply_to,
      message: formData.message,
      to_email: configData.email // destinataire : ton email
    };

    emailjs.send(
      "service_ani8i5a",   // ton Service ID
      "template_8qxavoa",   // ton Template ID EmailJS
      templateParams,
      "Z3-K96bRYFHghMHeW"       // ton User ID EmailJS
   )
    .then((response) => console.log("Email envoyé !", response))
    .catch((err) => console.error("Erreur EmailJS :", err));
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-80">
      <input
        type="text"
        name="from_name"
        placeholder="Ton nom"
        value={formData.from_name}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />
      <input
        type="email"
        name="reply_to"
        placeholder="Ton email"
        value={formData.reply_to}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />
      <textarea
        name="message"
        placeholder="Ton message"
        value={formData.message}
        onChange={handleChange}
        required
        className="border px-2 py-1 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {buttonText}
      </button>
    </form>
  );
}

export default ContactForm;