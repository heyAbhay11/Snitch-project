import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { useAuth } from '../hook/useAuth';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button';

const Register = () => {

    const { handleRegister } = useAuth()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        fullName: '',
        countryCode: 'IN',
        contact: '',
        email: '',
        password: '',
        isSeller: false
    });

    const stripRef = useRef(null);

    useEffect(() => {
        const strip = stripRef.current;
        if (!strip) return;

        const totalHeight = strip.scrollHeight / 2;
        const tl = gsap.to(strip, {
            y: -totalHeight,
            duration: 12,
            ease: 'none',
            repeat: -1,
            modifiers: {
                y: gsap.utils.unitize(y => parseFloat(y) % totalHeight),
            },
        });

        return () => tl.kill();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                [name]: checked
            }));
            return;
        }

        if (name === 'countryCode') {
            const normalized = value.replace(/[^\d+]/g, '').slice(0, 4);
            setFormData(prev => ({
                ...prev,
                countryCode: normalized ? normalized.replace(/^\+/, '') : ''
            }));
            return;
        }

        if (name === 'contact') {
            const cleanValue = value.replace(/[^\d]/g, '').slice(0, 10);
            setFormData(prev => ({
                ...prev,
                contact: cleanValue
            }));
            return;
        }

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await handleRegister({
                email: formData.email,
                countryCode: formData.countryCode,
                contact: formData.contact,
                password: formData.password,
                isSeller: formData.isSeller,
                fullname: formData.fullName,
            })
            setFormData({
                fullName: '',
                countryCode: 'IN',
                contact: '',
                email: '',
                password: '',
                isSeller: false
            })
            navigate("/")
        } catch (error) {
            console.error("Register failed", error)
        }
    };

    return (
        <main className="min-h-screen flex flex-col md:flex-row bg-[#0a0a0a] text-[#e5e2e1] font-sans selection:bg-emerald-500/30">
            {/* Editorial Image Section - GSAP Infinite Loop */}
            <section className="w-full md:w-1/2 lg:w-1/2 h-[35vh] md:h-screen sticky top-0 bg-[#0d0d0d] overflow-hidden z-20">
                <div className="relative w-full h-full overflow-hidden bg-black">
                    {/* Looping image strip — 2 copies for seamless repeat */}
                    <div ref={stripRef} className="flex flex-col w-full">
                        <img
                            alt="Snitch model design"
                            className="w-full h-auto min-h-screen object-cover"
                            src="/images/banner.png"
                        />
                        <img
                            alt="Snitch model design"
                            aria-hidden="true"
                            className="w-full h-auto min-h-screen object-cover"
                            src="/images/banner.png"
                        />
                    </div>

                    {/* Dark gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    {/* Brand Anchor Overlay */}
                    <div className="absolute bottom-8 left-6 md:bottom-12 md:left-10 lg:bottom-16 lg:left-14 z-10 max-w-[calc(100%-3rem)]">
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-[0.2em] text-white leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                            SNITCH
                        </h1>
                        <p className="mt-4 text-[#94d4b0] tracking-[0.25em] uppercase text-xs md:text-sm font-semibold">
                            Curated Fashion Collective
                        </p>
                    </div>
                </div>
            </section>

            {/* Right Side: Registration Form Section */}
            <section className="w-full md:w-1/2 lg:w-1/2 flex items-center justify-center relative bg-[#0a0a0a] px-6 sm:px-10 md:px-12 lg:px-16 py-12 md:py-20">
                {/* Subtle Ambient Background Glow */}
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-emerald-900/15 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="w-full max-w-md relative z-10">
                    <header className="mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#e5e2e1] mb-3">Create Account</h2>
                        <p className="text-[#8a938c] text-sm md:text-base">Enter your details to join our luxury atelier.</p>
                    </header>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Full Name */}
                        <div className="relative group">
                            <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-[#a0a8a2] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="fullName">
                                Full Name
                            </label>
                            <input
                                className="w-full bg-[#121212] border border-[#2a2a2a] rounded-lg px-4 py-3.5 text-base text-[#e5e2e1] placeholder-[#4f5752] focus:ring-1 focus:ring-[#94d4b0] focus:border-[#94d4b0] transition-all duration-300 outline-none shadow-sm"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Rivik Sharma"
                                type="text"
                                required
                            />
                        </div>

                        {/* Contact Number */}
                        <div className="relative group">
                            <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-[#a0a8a2] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="contact">
                                Contact Number
                            </label>
                            <div className="flex items-center bg-[#121212] border border-[#2a2a2a] rounded-lg focus-within:ring-1 focus-within:ring-[#94d4b0] focus-within:border-[#94d4b0] transition-all duration-300 overflow-hidden">
                                <div className="flex items-center shrink-0 border-r border-[#2a2a2a] px-3.5 py-3.5 text-[#e5e2e1] bg-[#161616]">
                                    <span className="text-[#8a938c] mr-1 text-sm font-semibold">+</span>
                                    <input
                                        className="w-10 bg-transparent border-0 text-[#e5e2e1] placeholder-[#4f5752] focus:ring-0 outline-none text-sm font-semibold uppercase"
                                        id="countryCode"
                                        name="countryCode"
                                        value={formData.countryCode}
                                        onChange={handleChange}
                                        placeholder="91"
                                        type="text"
                                        maxLength={3}
                                        aria-label="Country code"
                                    />
                                </div>
                                <input
                                    className="w-full bg-transparent border-0 px-4 py-3.5 text-[#e5e2e1] placeholder-[#4f5752] focus:ring-0 outline-none text-base"
                                    id="contact"
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    placeholder="9876543210"
                                    type="tel"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email Address */}
                        <div className="relative group">
                            <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-[#a0a8a2] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="email">
                                Email Address
                            </label>
                            <input
                                className="w-full bg-[#121212] border border-[#2a2a2a] rounded-lg px-4 py-3.5 text-base text-[#e5e2e1] placeholder-[#4f5752] focus:ring-1 focus:ring-[#94d4b0] focus:border-[#94d4b0] transition-all duration-300 outline-none shadow-sm"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="name@example.com"
                                type="email"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="relative group">
                            <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-[#a0a8a2] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="password">
                                Password
                            </label>
                            <input
                                className="w-full bg-[#121212] border border-[#2a2a2a] rounded-lg px-4 py-3.5 text-base text-[#e5e2e1] placeholder-[#4f5752] focus:ring-1 focus:ring-[#94d4b0] focus:border-[#94d4b0] transition-all duration-300 outline-none shadow-sm"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••••••"
                                type="password"
                                required
                            />
                        </div>

                        {/* isSeller Checkbox */}
                        <div className="flex items-center space-x-3 group cursor-pointer pt-1">
                            <div className="relative flex items-center">
                                <input
                                    className="peer h-5 w-5 appearance-none border border-[#3a3a3a] rounded bg-[#121212] checked:bg-[#94d4b0] checked:border-[#94d4b0] transition-all duration-200 cursor-pointer outline-none"
                                    id="isSeller"
                                    name="isSeller"
                                    type="checkbox"
                                    checked={formData.isSeller}
                                    onChange={handleChange}
                                />
                                <svg key="check-icon" className="absolute text-[#003823] w-3.5 h-3.5 opacity-0 peer-checked:opacity-100 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-200" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <label className="text-xs sm:text-sm font-medium text-[#c0c5c1] cursor-pointer group-hover:text-white transition-colors select-none" htmlFor="isSeller">
                                Register as a Seller (Designer / Atelier)
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-3">
                            <Button type="submit" variant="primary">
                                Register
                            </Button>
                        </div>

                        {/* Divider */}
                        <div className="relative flex items-center justify-center my-4">
                            <div className="border-t border-[#222222] w-full" />
                            <span className="bg-[#0a0a0a] px-4 text-xs uppercase tracking-widest text-[#666e69]">Or</span>
                            <div className="border-t border-[#222222] w-full" />
                        </div>

                        {/* Google Auth */}
                        <div>
                            <a
                                href="api/auth/google"
                                className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#2a2a2a] bg-[#121212] px-4 py-3.5 text-[#e5e2e1] transition-all duration-300 hover:border-[#94d4b0] hover:text-[#94d4b0] hover:bg-[#161616]"
                            >
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ffffff] text-xs font-bold text-[#1a1a1a]">G</span>
                                <span className="text-xs uppercase tracking-[0.2em] font-semibold">Continue with Google</span>
                            </a>
                        </div>

                        <div className="text-center pt-3">
                            <p className="text-xs md:text-sm text-[#8a938c]">
                                Already have an account?{' '}
                                <Link className="text-[#94d4b0] hover:underline font-semibold ml-1" to="/login">Sign In</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default Register;
