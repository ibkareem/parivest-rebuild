import { Quote } from "lucide-react";
import Image from "next/image";

export function Testimonial({
  quote,
  name,
  detail,
  image,
}: {
  quote: string;
  name: string;
  detail?: string;
  image: string;
}) {
  return (
    <figure className="testimonial-card">
      <Quote size={23} className="testimonial-mark" aria-hidden="true" />
      <blockquote>{quote}</blockquote>
      <figcaption className="testimonial-author">
        <Image
          src={image}
          alt={`Portrait of ${name}`}
          width={44}
          height={44}
          className="testimonial-avatar"
        />
        <span className="testimonial-author-text">
          <strong>{name}</strong>
          {detail ? <span>{detail}</span> : null}
          <span className="testimonial-stars" aria-label="Rated 5 out of 5">
            {[...Array(5)].map((_, i) => (
              <span key={i} aria-hidden="true">
                ★
              </span>
            ))}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
