'use client';

import Image from 'next/image';
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
} from "@tabler/icons-react";

const HeroSection = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Main Content */}
      <div className="relative h-screen flex items-center pt-24">
        {/* Left Accent Line */}
        <div className="absolute left-24 top-1/2 -translate-y-1/2 w-0.5 h-44 bg-white z-10">
          {/* Social icons below the line */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 flex flex-col gap-4 z-20">
            <a
              href="#"
              className="text-white hover:text-blue-400 transition-colors"
            >
              <IconBrandFacebook size={24} stroke={1.5} />
            </a>
            <a
              href="#"
              className="text-white hover:text-pink-400 transition-colors"
            >
              <IconBrandInstagram size={24} stroke={1.5} />
            </a>
            <a
              href="#"
              className="text-white hover:text-blue-400 transition-colors"
            >
              <IconBrandLinkedin size={24} stroke={1.5} />
            </a>
          </div>
        </div>

        {/* Hero Text */}
        <div className="max-w-[1400px] mx-auto px-32 relative z-10 ml-25">
          <h1 className="text-[60px] md:text-[80px] lg:text-[120px] leading-[1.1] font-bold font-bricolage">
            Design.
            <br />
            Development.
            <br />
            Consultant.
          </h1>
        </div>

        {/* Background Visual Element - Universe Image */}
        <div className="relative translate-y-24">
          <div className="w-[616px] h-[459px] rounded-[2px] ml-[-800px] relative">
            <Image
              src="/universe.png"
              alt="Universe"
              width={616}
              height={459}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          {/* Dark overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/80"></div>
        </div>

        {/* Right Accent Line */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-0.5 h-96 bg-white/30 z-10"></div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10"></div>
      </div>
    </div>
  );
};

export default HeroSection;
