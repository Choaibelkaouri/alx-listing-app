import Image from 'next/image';
import { CardProps } from '../../interfaces';

export default function Card({
  title,
  imageSrc,
  location,
  pricePerNight,
  rating,
  onClick,
}: CardProps) {
  return (
    <article
      className="group cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md"
      onClick={onClick}
      role="button"
      aria-label={`View ${title}`}
    >
      <div className="relative h-56 w-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority
        />
      </div>

      <div className="flex items-start justify-between gap-2 p-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-gray-900">{title}</h3>
          {location && <p className="truncate text-sm text-gray-600">{location}</p>}
          {typeof pricePerNight === 'number' && (
            <p className="mt-1 text-sm text-gray-900">
              <span className="font-medium">${pricePerNight}</span> night
            </p>
          )}
        </div>

        {typeof rating === 'number' && (
          <div className="shrink-0 rounded-full border px-2 py-1 text-xs font-medium text-gray-700">
            ★ {rating.toFixed(1)}
          </div>
        )}
      </div>
    </article>
  );
}
