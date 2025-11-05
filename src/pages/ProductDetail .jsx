import React from "react";
import { useParams } from "react-router-dom";
import { useProductById } from "../hooks/useProductById";
import { addToCartApi } from "../api/Cart";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addToCartApi,
    onSuccess: () => {
      toast.success("Product added to cart!");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      toast.error("Failed to add product. Please try again.");
    },
  });

  const { data, isLoading, error } = useProductById(id);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center">
        <h2 className="text-xl font-semibold text-gray-600">
          Loading product...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center">
        <h2 className="text-xl font-semibold text-red-500">
          Error loading product ❌
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image Column */}
        <div className="bg-white rounded-2xl p-8 shadow-xl flex items-center justify-center">
          <img
            // src={data.image}
            src={data.image || data.thumbnail}
            alt={data.title}
            className="max-h-96 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Details Column */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            {data.title}
          </h1>

          <div className="flex items-center gap-2 mb-5">
            <span className="text-yellow-500 text-xl">⭐</span>
            <span className="font-semibold text-gray-800">
              {data.rating.rate}
            </span>
            <span className="text-gray-500 text-sm">
              ({data.rating.count} reviews)
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {data.description}
          </p>

          <p className="text-4xl font-extrabold text-gray-900 mb-8">
            ₹{data.price}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => mutate(data)}
              disabled={isPending}
              className="px-8 py-3 bg-blue-600 text-white font-semibold cursor-pointer rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-60 disabled:cursor-not-allowed flex-1"
            >
              {isPending ? "Adding..." : "🛒 Add to Cart"}
            </button>

            <button className="px-8 py-3 bg-orange-500 text-white cursor-pointer font-semibold rounded-lg hover:bg-orange-600 transition-colors shadow-md flex-1">
              🔥 Buy Now
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600 space-y-2">
            <p>✅ Free delivery on orders over ₹50</p>
            <p>✅ Easy return & replacement</p>
          </div>
        </div>
      </div>
    </div>
  );
}