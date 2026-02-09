import { Facebook, Instagram, Youtube, Phone } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="w-full bg-gray-100 text-black font-sans">
            {/* First Div - Main Content */}
            <div className="container mx-auto px-4 py-8 md:py-12 border-b border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">

                    {/* Child 1: Headquarters & Info */}
                    <div className="flex flex-row justify-between lg:block">
                        {/* Left Side (Mobile) / Main Content */}
                        <div className="flex flex-col gap-8 max-w-[70%] lg:max-w-full">
                            {/* Logo Placeholder */}
                            <div className="">
                                <Image 
                                    src={"https://bioxin.com/_next/image?url=%2Flogo.png&w=256&q=75"}
                                    alt="site logo"
                                    height={60}
                                    width={120}
                                    className="object-contain"
                                />
                            </div>

                            <div>
                                <h3 className="font-normal text-base mb-6 uppercase">Headquarters</h3>
                                <p className="text-gray-400 mb-2 leading-relaxed">
                                    Level 4, Mirpur DOHS Cultural Centre,
                                    Road No-09, Mirpur DOHS, Pallabi, Dhaka-1216
                                </p>
                            </div>
                            {/* Clickable Phone Number */}
                            <div>
                                <a
                                    href="tel:+8801755667788"
                                    className="flex items-center gap-2 text-gray-400 border-[0.5px] rounded-2xl p-2 w-[45%] border-green-400 font-medium"
                                >
                                    <Phone size={16} />
                                    <span>9613 100 101</span>
                                </a>
                            </div>
                        </div>

                        {/* Right Side (Mobile) - Social Media Icons */}
                        {/* Hidden on medium screens */}
                        <div>
                            <div className='flex gap-4 md:hidden'>
                                <a href="#" className="p-2 bg-blue-600 text-white rounded-full">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-pink-600 text-white ">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2  rounded-full bg-red-600 text-white ">
                                <Youtube size={20} />
                            </a>
                            </div>
                            
                        </div>
                    </div>

                    {/* Child 2: Links - Two Columns */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8">
                        {/* Left Column */}
                        <div>
                            <h4 className="font-bold mb-4 uppercase text-xs tracking-wider">About Us</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:underline">About Bio-Xin</a></li>
                                <li><a href="#" className="hover:underline">Contact Us</a></li>
                                <li><a href="#" className="hover:underline">Career</a></li>
                                <li><a href="#" className="hover:underline">News & Events</a></li>
                                <li><a href="#" className="hover:underline">Branches</a></li>
                                <li><a href="#" className="hover:underline">FAQ</a></li>
                                <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                                <li><a href="#" className="hover:underline">Cookie Policy</a></li>
                                <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
                                <li><a href="#" className="hover:underline">Derma Scan</a></li>
                            </ul>
                        </div>

                        {/* Right Column */}
                        <div>
                            <div className="mb-6">
                                <h4 className="font-bold mb-4 uppercase text-xs tracking-wider">Become a Distributor</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:underline">Become a Distributor</a></li>
                                    <li><a href="#" className="hover:underline">International</a></li>
                                    <li><a href="#" className="hover:underline">Local</a></li>
                                    <li><a href="#" className="hover:underline">Franchise</a></li>
                                    <li><a href="#" className="hover:underline">Gift Voucher 250tk</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-bold mb-4 uppercase text-xs tracking-wider">My Account</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:underline">Login</a></li>
                                    <li><a href="#" className="hover:underline">Order History</a></li>
                                    <li><a href="#" className="hover:underline">My Wishlist</a></li>
                                    <li><a href="#" className="hover:underline">Track Order</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Child 3: Download, Updates, Newsletter */}
                    <div className="flex flex-col justify-start lg:items-start gap-6">

                        {/* 1. Download App */}
                        <div className='flex flex-col gap-4'>
                            <h3 className="text-base mb-3 text-center lg:text-left ">Download Bio-Xin App Now!</h3>
                            <div className="flex justify-center lg:justify-start gap-6">
                                <button className="bg-white text-black border-2 border-gray-400 px-6 md:px-4 py-2 rounded flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                                    <div className="text-[10px] leading-tight text-left">
                                        <div className='my-2'>GET IT ON</div>
                                        <div className="font-bold text-lg">Google Play</div>
                                    </div>
                                </button>
                                <button className="bg-white text-black border-2 border-gray-400 px-6 md:px-4 py-2 rounded flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                                    <div className="text-[10px] leading-tight text-left">
                                        <div className='my-2'>Download on the</div>
                                        <div className="font-bold text-lg">App Store</div>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* 2. Get Updates Text */}
                        <div className="">
                            <p className="font-bold mb-1">Get Updates!</p>
                            <p className="text-gray-600 leading-snug">
                                Enter Your E-mail below to be the first to know about new collections and product launches!
                            </p>
                        </div>

                        {/* 3. Newsletter Form */}
                        <form className="relative w-full flex  gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className=" w-full bg-white
                                 rounded-xl px-2 py-3 text-sm focus:outline-none  focus:ring-1 placeholder-gray-400 transition-all"
                                required
                            />
                            <button
                                type="submit"
                                className="absolute right-0 bg-black text-white px-4 py-3 uppercase font-bold text-sm tracking-wider transition-colors duration-300 hover:bg-yellow-400 cursor-pointer rounded-xl"
                            >
                                Subscribe
                            </button>
                        </form>

                    </div>

                </div>
            </div>

            {/* Second Div - Copyright */}
            <div className="py-6 text-center text-sm text-gray-500 ">
                <p>Copyright 2026 © Bio-Xin Cosmeceuticals.</p>
            </div>
        </footer>
    );
};

export default Footer;
