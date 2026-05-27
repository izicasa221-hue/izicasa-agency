"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import {
  Quote,
  Star,
} from "lucide-react";

import {
  Swiper,
  SwiperSlide,
} from "swiper/react";

import {
  Autoplay,
} from "swiper/modules";

import "swiper/css";

import Container from "../layout/container";

interface Testimonial {
  id: number;

  name: string;

  role: string;

  company?: string;

  content: string;

  rating: number;

  photo: string | null;
}

interface Props {
  testimonials:
    Testimonial[];
}

export default function TestimonialsClient({
  testimonials,
}: Props) {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-125 h-125 rounded-full bg-(--secondary)/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 w-125 h-125 rounded-full bg-(--primary)/10 blur-3xl" />
      </div>

      <Container>
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center">
          {/* BADGE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-(--secondary)/20 border border-(--secondary)/30 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-(--secondary)" />

            <span className="text-sm font-medium text-(--primary)">
              Témoignages clients
            </span>
          </motion.div>

          {/* TITLE */}
          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            className="text-4xl md:text-5xl font-black leading-tight text-(--foreground)"
          >
            Ce que nos clients
            <span className="gradient-text block">
              disent de nous
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="mt-6 text-lg text-(--foreground) leading-relaxed"
          >
            Nous accompagnons les entreprises,
            marques et entrepreneurs avec des
            solutions digitales modernes et
            orientées résultats.
          </motion.p>
        </div>

        {/* SLIDER */}
        <div className="mt-20">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },

              1280: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonials.map(
              (
                testimonial,
                index
              ) => (
                <SwiperSlide
                  key={
                    testimonial.id
                  }
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 40,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.7,
                      delay:
                        index * 0.1,
                    }}
                    whileHover={{
                      y: -10,
                    }}
                    className="group h-full"
                  >
                    {/* CARD */}
                    <div className="relative h-full bg-(--card)/70 backdrop-blur-xl border border-(--border)/50 rounded-4xl p-8 overflow-hidden shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-(--primary)/10 transition-all duration-500">
                      {/* HOVER BG */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-(--primary)/5 to-(--secondary)/10" />

                      {/* QUOTE ICON */}
                      <div className="relative w-16 h-16 rounded-3xl bg-(--primary)/10 flex items-center justify-center text-(--primary) mb-8">
                        <Quote
                          size={30}
                        />
                      </div>

                      {/* CONTENT */}
                      <p className="relative text-(--foreground) leading-relaxed text-lg">
                        “
                        {
                          testimonial.content
                        }
                        ”
                      </p>

                      {/* STARS */}
                      <div className="relative flex items-center gap-1 mt-8">
                        {[
                          ...Array(
                            testimonial.rating
                          ),
                        ].map(
                          (
                            _,
                            i
                          ) => (
                            <Star
                              key={
                                i
                              }
                              size={
                                18
                              }
                              className="fill-(--secondary) text-(--secondary)"
                            />
                          )
                        )}
                      </div>

                      {/* USER */}
                      <div className="relative flex items-center gap-4 mt-8">
                        {/* AVATAR */}
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-(--border)">
                          {testimonial.photo ? (
                            <Image
                              src={
                                testimonial.photo
                              }
                              alt={
                                testimonial.name
                              }
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-linear-to-br from-(--primary) to-(--secondary) flex items-center justify-center text-white font-black text-xl">
                              {testimonial.name.charAt(
                                0
                              )}
                            </div>
                          )}
                        </div>

                        {/* INFO */}
                        <div>
                          <h4 className="font-bold text-(--foreground)">
                            {
                              testimonial.name
                            }
                          </h4>

                          <p className="text-sm text-(--foreground)/60">
                            {
                              testimonial.role
                            }

                            {testimonial.company &&
                              ` — ${testimonial.company}`}
                          </p>
                        </div>
                      </div>

                      {/* GLOW */}
                      <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-(--secondary)/10 blur-3xl" />
                    </div>
                  </motion.div>
                </SwiperSlide>
              )
            )}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}