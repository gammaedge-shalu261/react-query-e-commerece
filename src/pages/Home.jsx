import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { Link } from "react-router-dom";
import ProductSkeleton from "./ProductSkeleton";
import { useCategories } from "../hooks/useCategories";
import HeroSlider from "../components/HeroSlider";



export default function Home() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("All");

  const { isLoading, error, data: productData, isFetching } = useProducts(page, category);
  const { data: categoriesData, isLoading: isLoadingCategories } = useCategories();

  const products = productData?.products || [];
  const totalProducts = productData?.total || 0;

  // Pagination only applies when "All" is selected
  const totalPages = (category === "All") ? Math.ceil(totalProducts / 10) : 1;
  const showPagination = (category === "All") && totalPages > 1;

  
  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  }
  
  const renderContent = () => {
    if (isLoading) {
      return Array(10)
        .fill(0)
        .map((_, i) => <ProductSkeleton key={i} />);
    }

    if (error) {
      console.log(error);
      return (
        <div className="col-span-full text-center py-12">
          <h2 className="text-xl font-semibold text-red-500">
            Error fetching products. Please try again later.
          </h2>
        </div>
      );
    }

    return products?.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl"
      >
      
        <Link to={`/product/${item.id}`} className="block">
          <div className="aspect-square w-full overflow-hidden bg-white">
            <img
              src={item.image || item.thumbnail}
              alt={item.title}
              className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Content Area */}
        <div className="p-4 flex flex-col flex-grow">
          <h4 className="text-base font-medium text-gray-800 line-clamp-2 h-12">
            <Link
              to={`/product/${item.id}`}
              className="hover:text-blue-600 transition-colors"
            >
              {item.title}
            </Link>
          </h4>

          <p className="text-xl font-bold text-gray-900 mt-2">₹{item.price}</p>

          {/* Spacer to push button to bottom */}
          <div className="flex-grow" />

          {/* Action Button */}
          <Link
            to={`/product/${item.id}`}
            className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-center font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    ));
  };
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">



      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        
        {/* Category Dropdown */}
        <div className="flex items-center gap-2">
            <label htmlFor="category" className="font-semibold text-gray-700">
                Filter by:
            </label>
            <select
                id="category"
                value={category}
                onChange={handleCategoryChange}
                disabled={isLoadingCategories}
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="All">All Categories</option>
                {categoriesData?.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                    </option>
                ))}
            </select>
        </div>

        {isFetching && <div className="text-blue-600">Loading...</div>}
      </div>
      <HeroSlider />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {renderContent()}
      </div>

      {/* 7. Conditionally show pagination */}
      {showPagination && (
        <div className="flex justify-center items-center gap-4 mt-12">
          <button
            onClick={() => setPage((old) => Math.max(old - 1, 1))}
            disabled={page === 1 || isFetching}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300"
          >
            Previous
          </button>
          <span className="font-semibold">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((old) => (old * 10 < totalProducts ? old + 1 : old))}
            disabled={isFetching || (page * 10 >= totalProducts)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}