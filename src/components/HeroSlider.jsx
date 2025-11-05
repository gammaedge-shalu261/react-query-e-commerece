import React from 'react'
import { Link } from 'react-router-dom';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const featuredCategories = [
    {
        name: "Latest Smartphones",
        slug: "smartphones",
        imageUrl: "https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437106.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
        name: "Powerful Laptops",
        slug: "laptops",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoteK3g91iaLQkcTHc0xh7Ie0Irmv1mZ4g2Q&s",
    },
    {
        name: "Luxury Fragrances",
        slug: "fragrances",
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=704",
    },
    {
        name: "Summer Dresses",
        slug: "womens-dresses",
        imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173",
    },
    {
        name: "Home Furniture",
        slug: "furniture",
        imageUrl: "https://images.unsplash.com/photo-1567016432779-094069958ea5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",
    },
];

export default function HeroSlider() {
    return (
        <div className="w-full mb-8">
            <Swiper
                modules={[Pagination, Navigation]}
                spaceBetween={70}
                slidesPerView={1}
                loop={true}
                // autoplay={{
                //     delay: 3000,
                //     disableOnInteraction: false,
                // }}
                pagination={{
                    clickable: true,
                }}
                // navigation={true}
                className="w-full h-[300px] md:h-[450px] rounded-lg overflow-hidden shadow-lg"
            >
                {featuredCategories.map((category) => (
                    <SwiperSlide key={category.slug}>
                        <Link
                            to={`/category/${category.slug}`}
                            className="relative w-full h-full block"
                        >
                            <img
                                src={category.imageUrl}
                                alt={category.name}
                                className=" absolute w-full h-full inset-0 object-cover"
                            />

                            <div className="absolute inset-0 z-10 bg-opacity-40 flex items-center justify-center bg-[rgba(0,0,0,0.3)]">
                                <h2 className="text-white text-3xl md:text-5xl font-bold p-4 text-center">
                                    {category.name}
                                </h2>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
