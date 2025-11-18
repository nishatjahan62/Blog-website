"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import BlogCard from "../Components/BlogCard";

export default function FeaturesSlider({ blogs }) {
  if (!blogs || blogs.length === 0) return null;

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={3}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        0: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {blogs.map((blog) => (
        <SwiperSlide key={blog._id}>
          <BlogCard blog={blog} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
