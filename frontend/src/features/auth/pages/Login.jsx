import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import gsap from 'gsap';
import { useAuth } from '../hook/useAuth';
import { Navigate } from 'react-router';
import Button from '../../../components/Button';

const Login = () => {

    const { handleLogin } = useAuth()

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const stripRef = useRef(null);

    useEffect(() => {
        const strip = stripRef.current;
        if (!strip) return;

        const totalHeight = strip.scrollHeight / 2; // Half because we have 2 copies
        const tl = gsap.to(strip, {
            y: -totalHeight,
            duration: 12,
            ease: 'power4.inOut',
            yoyo: true,
            repeat: -1,
            modifiers: {
                y: gsap.utils.unitize(y => parseFloat(y) % totalHeight),
            },
        });

        return () => tl.kill();
    }, []);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await handleLogin({
                email: formData.email,
                password: formData.password
            })

            setFormData({
                email: "",
                password: ""
            })
            navigate("/")
        } catch (error) {
            console.error("Login failed", error)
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
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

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

            {/* Right Side: Login Form Section */}
            <section className="w-full md:w-1/2 lg:w-1/2 flex items-center justify-center relative bg-[#0a0a0a] px-6 sm:px-10 md:px-12 lg:px-16 py-12 md:py-20">
                {/* Subtle Ambient Background Glow */}
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-emerald-900/15 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="w-full max-w-md relative z-10">
                    <header className="mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#e5e2e1] mb-3">Sign In</h2>
                        <p className="text-[#8a938c] text-sm md:text-base">Enter your credentials to access the atelier.</p>
                    </header>

                    <form onSubmit={handleSubmit} className="space-y-6">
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
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-xs uppercase tracking-[0.15em] font-semibold text-[#a0a8a2] group-focus-within:text-[#94d4b0] transition-colors" htmlFor="password">
                                    Password
                                </label>
                                <button type="button" className="text-xs tracking-wider text-[#8a938c] hover:text-[#94d4b0] transition-colors font-medium">
                                    Forgot Password?
                                </button>
                            </div>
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

                        {/* Submit Button */}
                        <div className="pt-2">
                            <Button type="submit" variant="primary">
                                Sign In
                            </Button>
                        </div>

                        {/* Divider */}
                        <div className="relative flex items-center justify-center my-6">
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

                        <div className="text-center pt-4">
                            <p className="text-xs md:text-sm text-[#8a938c]">
                                New to the Collective?{' '}
                                <Link className="text-[#94d4b0] hover:underline font-semibold ml-1" to="/register">Create Account</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default Login;
