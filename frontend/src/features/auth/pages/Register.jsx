import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { useAuth } from '../hook/useAuth';
import { useNavigate } from 'react-router';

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
        <main className="min-h-screen flex flex-col md:flex-row bg-[#0a0a0a] text-[#e5e2e1] font-sans selection:bg-emerald-500/30 overflow-x-hidden ">
            {/* Editorial Image Section - GSAP Infinite Loop */}
            <section className="flex md:w-1/2 lg:w-3/5 h-[40vh] md:h-screen sticky top-0 bg-white overflow-hidden z-20">
                <div className="relative w-full h-full overflow-hidden bg-white">
                    {/* Looping image strip — 2 copies for seamless repeat */}
                    <div ref={stripRef} className="flex flex-col w-full">
                        <img
                            alt="Snitch model design"
                            className="w-full object-cover"
                            src="/images/banner.png"
                        />
                        <img
                            alt="Snitch model design"
                            aria-hidden="true"
                            className="w-full object-cover"
                            src="/images/banner.png"
                        />
                    </div>

                    {/* Brand Anchor Overlay */}
                    <div className="absolute bottom-12 left-8 lg:bottom-16 lg:left-16 z-10 max-w-[calc(100%-4rem)]">
                        <h1 className="text-4xl lg:text-7xl font-extrabold tracking-[0.2em] text-[#000000] leading-[1.1] drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] wrap-break-word">
                            SNITCH
                        </h1>
                        <p className="mt-6 text-[#1a1c1e] tracking-[0.3em] uppercase text-[10px] lg:text-xs font-semibold opacity-80">
                            Curated Fashion Collective
                        </p>
                    </div>
                </div>
            </section>

            {/* Right Side: Registration Form Section */}
            <section className="flex-1 flex items-center justify-center relative bg-[#0a0a0a] px-8 py-20 md:px-16 lg:px-24">
                {/* Subtle Ambient Background Glow for Aesthetic Mixture */}
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-emerald-900/5 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="w-full max-w-md relative z-10">
                    {/* Mobile Only Branding */}
                    <div className="md:hidden mb-12">
                        <h1 className="text-3xl font-extrabold tracking-[0.15em] text-[#e5e2e1]">SNITCH</h1>
                    </div>

                    <header className="mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-[0.02em] text-[#e5e2e1] mb-4">Create Account</h2>
                        <p className="text-[#8a938c] text-sm tracking-wide">Enter your details to join our luxury atelier.</p>
                    </header>

                    <form onSubmit={handleSubmit} className="space-y-10 scrollbar-none">
                        {/* Full Name */}
                        <div className="relative group">
                            <label className="block text-[0.625rem] uppercase tracking-[0.2em] text-[#8a938c] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="fullName">
                                Full Name
                            </label>
                            <input
                                className="w-full bg-transparent border-0 border-b border-[#2a2a2a] py-3 px-0 text-[#e5e2e1] placeholder-[#404943] focus:ring-0 focus:border-[#94d4b0] transition-all duration-500 text-sm outline-none shadow-none focus:shadow-[0_4px_12px_-2px_rgba(148,212,176,0.12)]"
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
                            <label className="block text-[0.625rem] uppercase tracking-[0.2em] text-[#8a938c] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="contact">
                                Contact Number
                            </label>
                            <div className="flex items-center border-b border-[#2a2a2a] focus-within:border-[#94d4b0] transition-all duration-500 shadow-none focus-within:shadow-[0_4px_12px_-2px_rgba(148,212,176,0.12)]">
                                <div className="flex items-center shrink-0 border-r border-[#2a2a2a] pr-3 mr-3 text-[#e5e2e1]">
                                    <span className="text-[#8a938c] mr-1">+</span>
                                    <input
                                        className="w-12 bg-transparent border-0 text-[#e5e2e1] placeholder-[#404943] focus:ring-0 outline-none text-sm uppercase"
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
                                    className="w-full bg-transparent border-0 py-3 px-0 text-[#e5e2e1] placeholder-[#404943] focus:ring-0 outline-none text-sm"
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
                            <label className="block text-[0.625rem] uppercase tracking-[0.2em] text-[#8a938c] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="email">
                                Email Address
                            </label>
                            <input
                                className="w-full bg-transparent border-0 border-b border-[#2a2a2a] py-3 px-0 text-[#e5e2e1] placeholder-[#404943] focus:ring-0 focus:border-[#94d4b0] transition-all duration-500 text-sm outline-none shadow-none focus:shadow-[0_4px_12px_-2px_rgba(148,212,176,0.12)]"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="abc@gmai.com"
                                type="email"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="relative group">
                            <label className="block text-[0.625rem] uppercase tracking-[0.2em] text-[#8a938c] mb-2 group-focus-within:text-[#94d4b0] transition-colors" htmlFor="password">
                                Password
                            </label>
                            <input
                                className="w-full bg-transparent border-0 border-b border-[#2a2a2a] py-3 px-0 text-[#e5e2e1] placeholder-[#404943] focus:ring-0 focus:border-[#94d4b0] transition-all duration-500 text-sm outline-none shadow-none focus:shadow-[0_4px_12px_-2px_rgba(148,212,176,0.12)]"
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
                        <div className="flex items-center space-x-3 group cursor-pointer pt-2">
                            <div className="relative flex items-center">
                                <input
                                    className="peer h-5 w-5 appearance-none border border-[#2a2a2a] rounded-none bg-transparent checked:bg-[#94d4b0] checked:border-[#94d4b0] transition-all duration-300 cursor-pointer outline-none"
                                    id="isSeller"
                                    name="isSeller"
                                    type="checkbox"
                                    checked={formData.isSeller}
                                    onChange={handleChange}
                                />
                                <svg key="check-icon" className="absolute text-[#003823] w-3 h-3 opacity-0 peer-checked:opacity-100 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-300" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <label className="text-[10px] lg:text-xs tracking-widest text-[#8a938c] cursor-pointer group-hover:text-[#e5e2e1] transition-colors select-none uppercase font-label" htmlFor="isSeller">
                                Register as a Seller (Designer/Atelier)
                            </label>
                        </div>

                        <div className="pt-2">
                            <a
                                href="api/auth/google"
                                className="flex w-full items-center justify-center gap-3 rounded-full border border-[#2a2a2a] bg-[#111111] px-4 py-3 text-[#e5e2e1] transition-all duration-300 hover:border-[#94d4b0] hover:text-[#94d4b0] hover:shadow-[0_0_20px_rgba(148,212,176,0.12)]"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f5] text-xs font-bold text-[#1a1a1a]">G</span>
                                <span className="text-[0.625rem] uppercase tracking-[0.25em] font-semibold">Continue with Google</span>
                            </a>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6">
                            <button
                                className="w-full cursor-pointer bg-linear-to-br from-[#94d4b0] to-[#014029] text-[#003823] font-bold py-5 tracking-[0.25em] uppercase text-xs transition-all duration-700 hover:shadow-[0_0_25px_rgba(148,212,176,0.25)] hover:scale-[1.01] active:scale-[0.99] active:opacity-90"
                                type="submit"
                            >
                                Register
                            </button>
                        </div>

                        <div className="text-center mt-12">
                            <p className="text-[0.625rem] tracking-[0.2em] text-[#8a938c] uppercase">
                                Already have an account?
                                <Link className="text-[#94d4b0] ml-3 hover:text-emerald-300 transition-colors font-semibold" to="/login">Sign In</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default Register;
