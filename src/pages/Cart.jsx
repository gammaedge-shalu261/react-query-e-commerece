import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
// Reverted import path to match your original code.
import { getCartAPI, removeFromCartAPI, updateCartQtyAPI } from "../api/Cart";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

// Icon for the remove button
const TrashIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.54 0c-.27.041-.533.09-.79.14l-3.091 1.027A1.125 1.125 0 0 0 1.5 7.785v1.43a.75.75 0 0 0 .75.75h19.5a.75.75 0 0 0 .75-.75v-1.43a1.125 1.125 0 0 0-.85-1.127l-3.09-1.028c-.257-.05-.52-.099-.79-.14m-5.764 0a48.067 48.067 0 0 1-2.52.042m2.52 0a48.067 48.067 0 0 0-2.52.042m0 0C9.233 5.663 8.467 5.5 7.5 5.5S5.767 5.663 5.03 5.842m0 0a48.067 48.067 0 0 0-2.52.042m2.52 0a48.067 48.067 0 0 1-2.52.042m0 0c.27.041.533.09.79.14l3.091 1.027a1.125 1.125 0 0 1 .85 1.127v1.43a.75.75 0 0 1-.75.75H1.5a.75.75 0 0 1-.75-.75V7.785a1.125 1.125 0 0 1 .85-1.127l3.09-1.028c.257-.05.52-.099.79-.14m5.764 0a48.067 48.067 0 0 0 2.52.042m-2.52 0a48.067 48.067 0 0 1 2.52.042m0 0c-.27-.041-.533-.09-.79-.14l-3.091-1.027A1.125 1.125 0 0 1 7.5 7.785v1.43a.75.75 0 0 1-.75.75H.75a.75.75 0 0 1-.75-.75V7.785a1.125 1.125 0 0 1 .85-1.127l3.09-1.028c.257-.05.52-.099.79-.14m-5.764 0a48.067 48.067 0 0 1 2.52.042"
    />
  </svg>
);

// A better empty cart component
const EmptyCart = () => (
  <div className="text-center bg-white p-12 rounded-xl shadow-lg border border-gray-200">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
      Your Cart is Empty
    </h2>
    <p className="text-gray-600 mb-6">
      Looks like you haven't added anything to your cart yet.
    </p>
    <Link
      to="/"
      className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow"
    >
      Continue Shopping
    </Link>
  </div>
);

export default function Cart() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: getCartAPI,
  });

  const { mutate: updateQty } = useMutation({
    mutationFn: ({ id, type }) => updateCartQtyAPI(id, type),
    onSuccess: () => {
      toast.success("Cart updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      toast.error("Failed to update cart.");
    },
  });

  const { mutate: removeItem } = useMutation({
    mutationFn: (id) => removeFromCartAPI(id),
    onSuccess: () => {
      toast.success("Item removed from cart!");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => {
      toast.error("Failed to remove item.");
    },
  });

  if (isLoading) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-gray-600">Loading Cart...</h2>
      </div>
    );
  }

  const totalSum =
    data?.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0) || 0;

  if (data?.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-8">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {data?.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-lg border border-gray-200"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.image || item.thumbnail}
                  alt={item.title}
                  className="h-20 w-20 object-contain rounded-lg bg-white p-1 border border-gray-200"
                />
                <div className="flex-1">
                  <h2 className="font-semibold text-gray-800 line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 text-sm">₹{item.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-6">
                {/* Quantity Control */}
                <div className="flex items-center gap-2">
                  <button
                    className="w-8 h-8 border rounded-md hover:bg-gray-100 transition-colors text-lg font-medium text-gray-700 disabled:opacity-50 cursor-pointer"
                    onClick={() => updateQty({ id: item.id, type: "dec" })}
                    disabled={item.qty <= 1}
                  >
                    -
                  </button>
                  <span className="font-medium text-gray-900 w-8 text-center">
                    {item.qty ?? 1}
                  </span>
                  <button
                    className="w-8 h-8 border rounded-md hover:bg-gray-100 transition-colors text-lg font-medium text-gray-700 cursor-pointer"
                    onClick={() => updateQty({ id: item.id, type: "inc" })}
                  >
                    +
                  </button>
                </div>

                {/* Price & Remove */}
                <div className="text-right">
                  <p className="font-bold text-gray-900 text-lg">
                    ₹{(item.price * (item.qty ?? 1)).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 font-medium hover:text-red-800 transition-colors text-sm flex items-center gap-1 cursor-pointer"
                  >
                    {/* <TrashIcon /> */}
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Card */}
        <div className="lg:col-span-1 sticky top-24">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-medium">₹{totalSum.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="font-medium">FREE</span>
              </div>
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>₹{totalSum.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              className="w-full mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow cursor-pointer"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

