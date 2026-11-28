import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Crown, Images, MapPin } from "lucide-react";

import type { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const imageCount = service.images?.length ?? 0;

  const vendorName: string | undefined = service.vendorName;
  const vendorInitial = vendorName?.charAt(0).toUpperCase() ?? "V";
  const isPremium = Boolean(service.isPremium);

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-3xl border bg-card p-3 transition-all duration-500 hover:-translate-y-2 ${
        isPremium
          ? "border-accent/60 shadow-lg shadow-accent/15 ring-1 ring-accent/20 hover:border-accent hover:shadow-2xl hover:shadow-accent/25"
          : "border-border shadow-sm hover:border-accent/60 hover:shadow-2xl hover:shadow-primary/15"
      }`}
    >
      {/* Premium: top gold line */}
      {isPremium && (
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      )}

      <Link
        href={`/services/${service._id}`}
        aria-label={`View details of ${service.serviceName}`}
        className="flex h-full flex-col outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
      >
        {/* ---------- Image ---------- */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
          {service.images?.[0] ? (
            <Image
              src={service.images[0]}
              alt={service.serviceName}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <Images className="size-8 opacity-50" />
              <span className="text-xs">No image available</span>
            </div>
          )}

          {/* Gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

          {/* Category: top left */}
          <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] rounded-full border border-white/30 bg-card/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-primary shadow-sm backdrop-blur-md sm:left-3 sm:top-3 sm:max-w-[80%] sm:px-3.5 sm:py-1.5 sm:text-[11px]">
            {service.category}
          </span>

          {/* Premium badge: top right */}
          {isPremium && (
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full border border-white/40 bg-gradient-to-r from-accent via-[#E6C77E] to-accent px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-black shadow-lg shadow-black/25 sm:right-3 sm:top-3 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px]">
              <Crown className="size-3 sm:size-3.5" />
              Premium
            </span>
          )}
          {/* Image count: bottom right */}
          {imageCount > 1 && (
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Images className="size-3.5" />
              {imageCount}
            </span>
          )}

          {/* Floating price: bottom left */}
          <div className="absolute bottom-2 left-2 rounded-xl bg-primary px-3 py-1.5 text-primary-foreground shadow-lg shadow-black/25 sm:bottom-3 sm:left-3 sm:rounded-2xl sm:px-4 sm:py-2">
            <p className="text-[8px] font-medium uppercase leading-none tracking-wider text-primary-foreground/70 sm:text-[10px]">
              Starting from
            </p>
            <p className="mt-1 text-sm font-bold leading-none sm:text-lg">
              ${service.price.toLocaleString("en-BD")}
            </p>
          </div>
        </div>

        {/* ---------- Content ---------- */}
        <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
          <h3 className="whitespace-nowrap font-heading text-base font-semibold leading-tight text-foreground transition-colors duration-300 group-hover:text-primary sm:text-2xl">
            {service.serviceName}
          </h3>
          <span className="mt-2 h-[2px] w-10 rounded-full bg-gradient-to-r from-accent to-transparent transition-all duration-500 group-hover:w-20" />

          <p className="mt-3 flex items-center gap-1.5 pb-3 text-sm text-muted-foreground">
            <MapPin className="size-3.5 shrink-0 text-accent" />
            <span className="truncate">{service.location}</span>
          </p>

          {/* ---------- Footer: vendor + arrow ---------- */}
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-border pt-4">
            <div className="flex min-w-0 items-center gap-3">
              {/* Avatar with crown badge for premium */}
              <span className="relative shrink-0">
                {service.vendorImage ? (
                  <Image
                    src={service.vendorImage}
                    alt={`${vendorName ?? "Vendor"} profile`}
                    width={40}
                    height={40}
                    className={`size-10 rounded-full object-cover ring-2 ${
                      isPremium ? "ring-accent" : "ring-accent/40"
                    }`}
                  />
                ) : (
                  <span
                    className={`flex size-10 items-center justify-center rounded-full bg-primary/10 font-heading text-lg font-semibold text-primary ring-2 ${
                      isPremium ? "ring-accent" : "ring-accent/40"
                    }`}
                  >
                    {vendorInitial}
                  </span>
                )}

                {isPremium && (
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-card bg-accent text-accent-foreground shadow-sm">
                    <Crown className="size-2.5 text-black" />
                  </span>
                )}
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase leading-none tracking-wider text-muted-foreground">
                  Listed by
                </p>

                <p className="mt-1 truncate text-sm font-semibold text-foreground">
                  {vendorName ?? "WedPlan Vendor"}
                </p>
              </div>
            </div>

            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md group-hover:shadow-primary/30">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>

      {/* Bottom line animation */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-primary transition-transform duration-500 group-hover:scale-x-100" />
    </article>
  );
}
