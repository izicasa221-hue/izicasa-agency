/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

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
  useDropzone,
} from "react-dropzone";

import {
  ArrowRight,
  ArrowLeft,
  Check,
  Upload,
} from "lucide-react";

import {
  uploadFiles,
} from "@/services/upload-files";

import {
  submitQuoteRequest,
} from "@/services/submit-quote-request";

const schema = z.object({
  fullName:
    z.string().min(2),

  email:
    z.string().email(),

  phone:
    z.string().optional(),

  company:
    z.string().optional(),

  projectType:
    z.string(),

  services:
    z.array(z.string()),

  budget:
    z.string(),

  timeline:
    z.string(),

  description:
    z.string().min(10),
});

type FormValues =
  z.infer<typeof schema>;

const projectTypes = [
  "Website",
  "Branding",
  "Marketing",
  "Mobile App",
  "Production Vidéo",
];

const servicesList = [
  "UI/UX Design",
  "SEO",
  "Développement Web",
  "Branding",
  "Community Management",
  "Production Vidéo",
];

const budgets = [
  "Moins 500k CFA",
  "Plus de 500k  et moins 1M CFA",
  "Plus de 1M  et moins 3M CFA",
  "Plus de 3M et moins de 5M CFA",
  "Plus de 5M CFA"
];

const timelines = [
  "Urgent",
  "Un mois",
  "Deux à trois mois",
  "Flexible",
];

export default function QuotePage() {
  const [step, setStep] =
    useState(1);

  const [
    uploadedFiles,
    setUploadedFiles,
  ] = useState<File[]>([]);

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const {
    register,

    handleSubmit,

    setValue,

    watch,

    trigger,
  } = useForm<FormValues>({
    resolver:
      zodResolver(schema),

    defaultValues: {
      services: [],
    },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const values = watch();

  const {
    getRootProps,
    getInputProps,
  } = useDropzone({
    onDrop: (
      acceptedFiles
    ) => {
      setUploadedFiles(
        acceptedFiles
      );
    },
  });

  async function nextStep() {
    let fields: (keyof FormValues)[] =
      [];

    if (step === 1) {
      fields = [
        "fullName",
        "email",
      ];
    }

    if (step === 2) {
      fields = [
        "projectType",
      ];
    }

    if (step === 3) {
      fields = [
        "services",
      ];
    }

    if (step === 4) {
      fields = [
        "budget",
        "timeline",
      ];
    }

    if (step === 5) {
      fields = [
        "description",
      ];
    }

    const valid =
      await trigger(fields);

    if (!valid) {
      return;
    }

    setStep((prev) =>
      prev + 1
    );
  }

  async function onSubmit(
    data: FormValues
  ) {
    try {
      setIsSubmitting(true);

      let attachmentIds:
        number[] = [];

      if (
        uploadedFiles.length >
        0
      ) {
        const uploaded =
          await uploadFiles(
            uploadedFiles
          );

        attachmentIds =
          uploaded.map(
            (
              file: any
            ) => file.id
          );
      }

      await submitQuoteRequest(
        {
          ...data,

          attachments:
            attachmentIds,

          source:
            "Website",
        }
      );

      await fetch(
        "/api/send-quote-email",
        {
            method: "POST",

            headers: {
            "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
            data
            ),
        }
        );

      setStep(6);
    } catch (
      error
    ) {
      console.error(
        error
      );

      alert(
        "Erreur lors de l’envoi."
      );
    } finally {
      setIsSubmitting(
        false
      );
    }
  }

  return (
    <main className="relative overflow-hidden section-padding">
      {/* BG */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-150 h-150 rounded-full bg-(--primary)/5 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-150 h-150 rounded-full bg-(--secondary)/10 blur-3xl" />
      </div>

      <div className="container-custom max-w-5xl">
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] text-(--foreground)">
            Parlons de votre
            <span className="gradient-text block">
              projet digital
            </span>
          </h1>

          <p className="mt-8 text-xl text-(--foreground)/70">
            Construisons ensemble une
            expérience digitale premium.
          </p>
        </div>

        {/* PROGRESS */}
        {step < 6 && (
          <div className="mt-16">
            <div className="h-2 rounded-full bg-(--border)">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-(--primary) to-(--secondary)"
                animate={{
                  width: `${
                    (step / 5) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit(
            onSubmit
          )}
          className="mt-16"
        >
          <AnimatePresence mode="wait">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -50,
                }}
                className="space-y-6"
              >
                <input
                  {...register(
                    "fullName"
                  )}
                  placeholder="Nom complet"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-(--card) px-6"
                />

                <input
                  {...register(
                    "email"
                  )}
                  placeholder="Email"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-(--card) px-6"
                />

                <input
                  {...register(
                    "phone"
                  )}
                  placeholder="Téléphone"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-(--card) px-6"
                />

                <input
                  {...register(
                    "company"
                  )}
                  placeholder="Entreprise"
                  className="w-full h-16 rounded-2xl border border-(--border) bg-(--card) px-6"
                />
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -50,
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {projectTypes.map(
                  (type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() =>
                        setValue(
                          "projectType",
                          type
                        )
                      }
                      className={`rounded-4xl border p-8 text-left transition-all ${
                        values.projectType ===
                        type
                          ? "border-(--primary) bg-(--primary)/5"
                          : "border-(--border)"
                      }`}
                    >
                      <h3 className="text-2xl font-bold">
                        {type}
                      </h3>
                    </button>
                  )
                )}
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -50,
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {servicesList.map(
                  (
                    service
                  ) => {
                    const selected =
                      values.services.includes(
                        service
                      );

                    return (
                      <button
                        type="button"
                        key={
                          service
                        }
                        onClick={() => {
                          const current =
                            values.services;

                          if (
                            selected
                          ) {
                            setValue(
                              "services",
                              current.filter(
                                (
                                  item
                                ) =>
                                  item !==
                                  service
                              )
                            );
                          } else {
                            setValue(
                              "services",
                              [
                                ...current,
                                service,
                              ]
                            );
                          }
                        }}
                        className={`rounded-4xl border p-6 text-left transition-all ${
                          selected
                            ? "border-(--primary) bg-(--primary)/5"
                            : "border-(--border)"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">
                            {
                              service
                            }
                          </span>

                          {selected && (
                            <Check />
                          )}
                        </div>
                      </button>
                    );
                  }
                )}
              </motion.div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -50,
                }}
                className="space-y-10"
              >
                {/* BUDGET */}
                <div>
                  <h3 className="text-2xl font-bold mb-6">
                    Budget
                  </h3>

                  <div className="grid gap-4">
                    {budgets.map(
                      (
                        budget
                      ) => (
                        <button
                          type="button"
                          key={
                            budget
                          }
                          onClick={() =>
                            setValue(
                              "budget",
                              budget
                            )
                          }
                          className={`rounded-2xl border p-5 text-left ${
                            values.budget ===
                            budget
                              ? "border-(--primary) bg-(--primary)/5"
                              : "border-(--border)"
                          }`}
                        >
                          {
                            budget
                          }
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* TIMELINE */}
                <div>
                  <h3 className="text-2xl font-bold mb-6">
                    Timeline
                  </h3>

                  <div className="grid gap-4">
                    {timelines.map(
                      (
                        item
                      ) => (
                        <button
                          type="button"
                          key={
                            item
                          }
                          onClick={() =>
                            setValue(
                              "timeline",
                              item
                            )
                          }
                          className={`rounded-2xl border p-5 text-left ${
                            values.timeline ===
                            item
                              ? "border-(--primary) bg-(--primary)/5"
                              : "border-(--border)"
                          }`}
                        >
                          {item}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 5 */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -50,
                }}
                className="space-y-8"
              >
                <textarea
                  {...register(
                    "description"
                  )}
                  rows={8}
                  placeholder="Décrivez votre projet..."
                  className="w-full rounded-4xl border border-(--border) bg-(--card) p-6"
                />

                {/* DROPZONE */}
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed border-(--border) rounded-4xl p-12 text-center cursor-pointer hover:border-(--primary) transition-colors"
                >
                  <input
                    {...getInputProps()}
                  />

                  <Upload className="mx-auto mb-4" />

                  <p className="text-lg font-medium">
                    Glissez vos fichiers ici
                  </p>

                  <p className="text-sm text-(--foreground)/50 mt-2">
                    PDF, images, DOCX...
                  </p>
                </div>

                {/* FILES */}
                {uploadedFiles.length >
                  0 && (
                  <div className="space-y-3">
                    {uploadedFiles.map(
                      (
                        file
                      ) => (
                        <div
                          key={
                            file.name
                          }
                          className="rounded-2xl border border-(--border) p-4"
                        >
                          {
                            file.name
                          }
                        </div>
                      )
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* SUCCESS */}
            {step === 6 && (
              <motion.div
                key="success"
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="text-center py-24"
              >
                <div className="w-28 h-28 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mx-auto">
                  <Check size={50} />
                </div>

                <h2 className="mt-10 text-5xl font-black">
                  Demande envoyée
                </h2>

                <p className="mt-6 text-xl text-(--foreground)/70">
                  Notre équipe vous
                  contactera rapidement.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NAVIGATION */}
          {step < 6 && (
            <div className="flex items-center justify-between mt-16">
              <button
                type="button"
                onClick={() =>
                  setStep(
                    step - 1
                  )
                }
                disabled={step === 1}
                className="flex items-center gap-3 px-7 py-4 rounded-full border border-(--border) disabled:opacity-30"
              >
                <ArrowLeft />

                Retour
              </button>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={
                    nextStep
                  }
                  className="flex items-center gap-3 px-8 py-4 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white font-semibold"
                >
                  Continuer

                  <ArrowRight />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={
                    isSubmitting
                  }
                  className="flex items-center gap-3 px-8 py-4 rounded-full bg-linear-to-r from-(--primary) to-(--primary-dark) text-white font-semibold"
                >
                  {isSubmitting
                    ? "Envoi..."
                    : "Envoyer la demande"}
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </main>
  );
}