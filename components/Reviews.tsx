"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Amazing ambience, delicious food and excellent service. A wonderful place to relax and spend quality time.",
  },
  {
    name: "Priya Das",
    review:
      "Loved the coffee and food. The cozy atmosphere makes it a perfect place to hang out with friends.",
  },
  {
    name: "Amit Roy",
    review:
      "Beautiful interior, tasty dishes and friendly staff. Had a great experience at The HideOut Café.",
  },
  {
    name: "Sneha Bora",
    review:
      "One of the best café experiences in Guwahati. The ambience and food quality are impressive.",
  },
  {
    name: "Arjun Das",
    review:
      "Great place for coffee, conversations and delicious meals. Definitely worth visiting again.",
  },
  {
    name: "Neha Sharma",
    review:
      "A beautiful café with a relaxing vibe, amazing presentation and excellent customer service.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What Our Customers Say
        </motion.h2>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <h3>{review.name}</h3>

              <p>
                "{review.review}"
              </p>

              <div className="stars">
                ★★★★★
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}