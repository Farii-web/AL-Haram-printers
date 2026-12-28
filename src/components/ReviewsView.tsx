import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ReviewsView: React.FC = () => {
  const { reviews, addReview, products } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [area, setArea] = useState('');
  const [serviceOrdered, setServiceOrdered] = useState(products[0]?.name ?? 'Flex Banner Printing');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) {
      setError('Please enter your name and review feedback.');
      return;
    }
    setError('');
    addReview({
      customerName: customerName.trim(),
      businessName: businessName.trim() || 'Verified Customer',
      area: area.trim() || 'Faisalabad',
      serviceOrdered,
      rating,
      comment: comment.trim(),
    });
    setCustomerName('');
    setBusinessName('');
    setArea('');
    setComment('');
    setRating(5);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-pink-700">Customer Feedback</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Reviews from Faisalabad businesses &amp; families
          </h1>
          <p className="text-base text-slate-600">
            Read verified print quality stories or share your experience with Al-Haram Digital Flex Printers.
          </p>
        </div>

        <div className="shrink-0 text-left sm:text-right">
          <div className="flex items-center sm:justify-end gap-1.5">
            <span className="text-4xl font-extrabold text-slate-950 tabular-nums">{avgRating}</span>
            <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            Based on {reviews.length} customer reviews
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Review List */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-5">
          {reviews.map((rev) => (
            <motion.article
              key={rev.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-500' : 'text-slate-200'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-400">{rev.date}</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-slate-950">{rev.customerName}</span>
                  <span className="text-slate-400 mx-1.5">·</span>
                  <span className="text-slate-600">{rev.businessName}</span>
                </div>
                <span className="text-sky-700 font-medium">
                  {rev.serviceOrdered} · {rev.area}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Submit Review Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 lg:sticky lg:top-24"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-950">Write a Review</h2>
            <p className="text-xs text-slate-500">
              How was the print quality, turnaround time, and counter service?
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-700 block">Your Rating</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() => setRating(starVal)}
                  aria-label={`Rate ${starVal} stars`}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-6 h-6 ${
                      starVal <= rating
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your Full Name *"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Shop / Company"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
            />
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Area (e.g. D-Ground)"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
            />
          </div>

          <select
            value={serviceOrdered}
            onChange={(e) => setServiceOrdered(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-sky-600 focus:outline-none"
          >
            {products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>

          <textarea
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with color accuracy, paper stock, or urgent delivery..."
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-sky-600 focus:outline-none"
          />

          {error && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
          >
            Publish Review
          </button>
        </form>
      </div>
    </div>
  );
};
