"use client";

import {
  useState,
} from "react";

import {
  useForm,
} from "react-hook-form";

import {
  z,
} from "zod";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import {
  motion,
} from "framer-motion";

import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import {
  submitContactForm,
} from "@/services/submit-contact-form";

const schema = z.object({
  name: z
    .string()
    .min(2),

  email: z
    .string()
    .email(),

  company:
    z.string().optional(),

  subject: z
    .string()
    .min(3),

  message: z
    .string()
    .min(10),
});

type FormValues =
  z.infer<typeof schema>;

export default function ContactPage() {
  const [
    isLoading,
    setIsLoading,
  ] = useState(false);

  const [
    isSuccess,
    setIsSuccess,
  ] = useState(false);

  const {
    register,
    handleSubmit,

    reset,

    formState: {
      errors,
    },
  } = useForm<FormValues>({
    resolver:
      zodResolver(schema),
  });

  async function onSubmit(
    values: FormValues
  ) {
    try {
      setIsLoading(true);

      await submitContactForm(
        values
      );
      await fetch(
        "/api/send-contact-email",
        {
            method: "POST",

            headers: {
            "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
            values
            ),
        }
        );

      setIsSuccess(true);

      reset();
    } catch {
      alert(
        "Une erreur est survenue."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative overflow-hidden section-padding">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-150 h-150 rounded-full bg-(--primary)/5 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-150 h-150 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <div className="container-custom">
        {/* HEADER */}
        <div className="max-w-3xl">
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)"
          >
            Parlons de votre
            <span className="gradient-text block">
              prochain projet
            </span>
          </motion.h1>

          <p className="mt-8 text-xl text-(--foreground)/70 leading-relaxed">
            Discutons ensemble de votre
            stratégie digitale et créons une
            expérience premium pour votre
            marque.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16">
          {/* LEFT */}
          <div className="space-y-8">
            {/* CARD */}
            <div className="rounded-4xl border border-(--border) bg-(--card) p-8 backdrop-blur-xl">
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-(--primary)/10 flex items-center justify-center text-(--primary)">
                    <Mail />
                  </div>

                  <div>
                    <p className="text-sm text-(--foreground)/40">
                      Email
                    </p>

                    <h3 className="text-xl font-bold text-(--foreground)">
                      izicasa221@gmail.com
                    </h3>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-(--primary)/10 flex items-center justify-center text-(--primary)">
                    <Phone />
                  </div>

                  <div>
                    <p className="text-sm text-(--foreground)/40">
                      Téléphone
                    </p>

                    <h3 className="text-xl font-bold text-(--foreground)">
                      +221 (33 990 27 66 / 77 367 99 85)
                    </h3>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-(--primary)/10 flex items-center justify-center text-(--primary)">
                    <MapPin />
                  </div>

                  <div>
                    <p className="text-sm text-(--foreground)/40">
                      Adresse
                    </p>

                    <h3 className="text-xl font-bold text-(--foreground)">
                      Ziguinchor, Sénégal
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/221773679985"
              target="_blank"
              className="flex items-center justify-center gap-3 rounded-4xl bg-green-500 text-white py-6 font-semibold text-lg hover:scale-[1.02] transition-transform"
            >
              <MessageCircle />

              Discuter sur WhatsApp
            </a>

            {/* MAP */}
            <div className="overflow-hidden rounded-4xl border border-(--border) h-100">
              <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3894.336982234546!2d-16.272215499999998!3d12.5600175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xee7931d68ba58b1%3A0xe921b3bab720f1!2zSXppY2FzYSBTw6luw6lnYWw!5e0!3m2!1sfr!2ssn!4v1779819649184!5m2!1sfr!2ssn" width="600" height="450"
               className="w-full h-full border-0"
              loading="lazy"
               ></iframe>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-4xl border border-(--border) bg-(--card) p-8 md:p-10 backdrop-blur-xl">
            <form
              onSubmit={handleSubmit(
                onSubmit
              )}
              className="space-y-7"
            >
              {/* NAME */}
              <div>
                <input
                  {...register(
                    "name"
                  )}
                  placeholder="Votre nom"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-transparent px-6 outline-none focus:border-(--primary)"
                />

                {errors.name && (
                  <p className="mt-2 text-sm text-red-500">
                    Nom invalide
                  </p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <input
                  {...register(
                    "email"
                  )}
                  placeholder="Votre email"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-transparent px-6 outline-none focus:border-(--primary)"
                />

                {errors.email && (
                  <p className="mt-2 text-sm text-red-500">
                    Email invalide
                  </p>
                )}
              </div>

              {/* COMPANY */}
              <input
                {...register(
                  "company"
                )}
                placeholder="Entreprise (optionnel)"
                className="w-full h-16 rounded-2xl border border-(--border) bg-transparent px-6 outline-none focus:border-(--primary)"
              />

              {/* SUBJECT */}
              <div>
                <input
                  {...register(
                    "subject"
                  )}
                  placeholder="Sujet"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-transparent px-6 outline-none focus:border-(--primary)"
                />

                {errors.subject && (
                  <p className="mt-2 text-sm text-red-500">
                    Sujet invalide
                  </p>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <textarea
                  {...register(
                    "message"
                  )}
                  placeholder="Votre message..."
                  rows={7}
                  className="w-full rounded-2xl border border-(--border) bg-transparent p-6 outline-none focus:border-(--primary)"
                />

                {errors.message && (
                  <p className="mt-2 text-sm text-red-500">
                    Message trop court
                  </p>
                )}
              </div>

              {/* SUCCESS */}
              {isSuccess && (
                <div className="rounded-2xl bg-green-500/10 border border-green-500/20 p-5 text-green-600">
                  Message envoyé avec succès.
                </div>
              )}

              {/* BUTTON */}
              <button
                disabled={isLoading}
                className="w-full h-16 rounded-2xl bg-linear-to-r from-(--primary) to-(--primary-dark) text-white font-semibold text-lg hover:scale-[1.01] transition-transform disabled:opacity-50"
              >
                {isLoading
                  ? "Envoi..."
                  : "Envoyer le message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}