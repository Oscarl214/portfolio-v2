import React from 'react';
import BlogHeader from '../componenets/blogpage/typing';
import BlogCard from '../componenets/blogpage/blogcard';
import Link from 'next/link';
import { IoArrowBack } from 'react-icons/io5';

const Blogs = () => {
  return (
    <div className="min-h-screen bg-alpine-obsidian text-alpine-cream pt-32 pb-24 project-container">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-alpine-gold hover:text-alpine-cream transition-colors"
          >
            <IoArrowBack />
            <span>Back Home</span>
          </Link>
        </div>
        <div className="flex justify-center font-semibold lg:text-5xl text-3xl text-alpine-cream mb-10 tracking-tight">
          <BlogHeader />
        </div>
        <BlogCard />
      </div>
    </div>
  );
};

export default Blogs;
