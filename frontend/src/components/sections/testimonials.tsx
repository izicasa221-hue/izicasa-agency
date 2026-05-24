import {
  getTestimonials,
} from "@/services/get-testimonials";

import {
  mapTestimonial,
} from "@/mappers/testimonial-mapper";

import TestimonialsClient from "./testimonials-client";

export default async function Testimonials() {
  const testimonialsData =
    await getTestimonials();

  const testimonials =
    testimonialsData.map(
      mapTestimonial
    );

  return (
    <TestimonialsClient
      testimonials={
        testimonials
      }
    />
  );
}