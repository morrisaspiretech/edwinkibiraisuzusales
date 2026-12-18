import React from "react";
import { Star, ExternalLink, MessageSquarePlus } from "lucide-react";
import { GoogleReviewsSummary } from "@/lib/google-reviews";

export default function GoogleReviewsSection({
  data,
}: {
  data: GoogleReviewsSummary;
}) {
  return (
    <section className="section-lazy py-8 px-4 sm:px-6 bg-[#f8f9fa] border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Compact Header Bar */}
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            data.configured && data.reviews.length > 0 ? "pb-5 border-b border-gray-200" : ""
          }`}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-1 w-7 bg-[#D62B2B]" />
              <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">
                Google Business Profile · Edwin Kibira Isuzu Sales
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#141414] uppercase tracking-tight">
              What Our <span className="text-[#D62B2B]">Customers Say</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 min-h-[42px] rounded-lg">
              <span className="font-black text-sm text-[#141414] tabular-nums">
                {data.rating !== null ? data.rating.toFixed(1) : "5.0"}
              </span>
              <div className="flex gap-0.5" aria-hidden="true">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={13}
                    className={
                      idx < Math.round(data.rating || 5)
                        ? "text-amber-500 fill-amber-500"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-[11px] font-bold text-gray-600">
                {data.totalReviews !== null
                  ? `(${data.totalReviews} Google reviews)`
                  : "(Verified on Google Maps)"}
              </span>
            </div>

            <a
              href={data.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white border border-gray-300 hover:border-[#D62B2B] text-[#141414] px-3.5 py-2 min-h-[42px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              Read Reviews
              <ExternalLink size={12} />
            </a>

            <a
              href={data.writeReviewUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#141414] hover:bg-[#D62B2B] text-white px-3.5 py-2 min-h-[42px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              <MessageSquarePlus size={13} />
              Write Review
            </a>
          </div>
        </div>

        {/* Live Synced Google Reviews Row when Places API key is present */}
        {data.configured && data.reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
            {data.reviews.map((review, i) => (
              <article
                key={`${review.authorName}-${i}`}
                className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={12}
                          className={
                            j < review.rating
                              ? "text-amber-500 fill-amber-500"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                      {review.relativeTime}
                    </span>
                  </div>
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-gray-100">
                  {review.authorPhoto && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={review.authorPhoto}
                      alt={review.authorName}
                      width={26}
                      height={26}
                      loading="lazy"
                      className="w-6 h-6 rounded-full object-cover border border-gray-200"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-black text-[#141414] text-xs uppercase truncate">
                      {review.authorName}
                    </p>
                    <p className="text-[10px] text-gray-500 font-semibold">
                      Google Maps Review
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
