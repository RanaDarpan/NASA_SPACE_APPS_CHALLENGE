import { Button } from '@/components/ui/button';
import { Award, BarChart, Bot, Building, ChevronRight, HardHat, ShieldCheck, Waves } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0F172A]">
      <header className="px-4 lg:px-8 h-20 flex items-center justify-between border-b border-gray-200">
        <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-500">
            <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
          <span className="font-bold text-2xl font-headline text-[#0F172A]">City Insights</span>
        </Link>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="/dashboard" className="hover:text-emerald-500 transition-colors" prefetch={false}>Dashboard</Link>
            <Link href="#" className="hover:text-emerald-500 transition-colors" prefetch={false}>Features</Link>
            <Link href="#" className="hover:text-emerald-500 transition-colors" prefetch={false}>Pricing</Link>
          </nav>
          <Link href="/login" className="hidden sm:inline-flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-6 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100" prefetch={false}>
            Sign In
          </Link>
          <Button asChild className="bg-emerald-500 text-white hover:bg-emerald-600 transition-transform duration-200 ease-in-out hover:scale-105">
            <Link href="#" prefetch={false}>
              Get Started Free
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative w-full pt-24 pb-32 md:pt-32 md:pb-48">
          <div className="absolute inset-0 z-0">
             <Image
                src="https://picsum.photos/seed/skyline-viz/1800/1000"
                fill
                quality={90}
                style={{objectFit: 'cover'}}
                alt="City skyline with data visualization overlay"
                data-ai-hint="city skyline data visualization"
                className="opacity-20"
              />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white" />
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter font-headline text-[#0F172A] leading-tight">
                Transform City Planning with Real-Time AI Geospatial Intelligence
              </h1>
              <p className="max-w-2xl text-lg md:text-xl text-gray-600">
                Get actionable insights from satellite imagery, infrastructure data, and community patterns - all in one intuitive platform.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                 <Button size="lg" className="bg-emerald-500 text-white text-lg w-full sm:w-auto px-10 py-7 rounded-lg font-semibold shadow-lg transition-transform duration-200 ease-in-out hover:scale-105 hover:bg-emerald-600 group">
                  Get Started Free
                  <ChevronRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
                </Button>
                 <Button size="lg" variant="outline" className="text-lg w-full sm:w-auto px-10 py-7 rounded-lg font-semibold border-2 bg-transparent hover:bg-gray-100">
                  See Platform Demo
                </Button>
              </div>
              <p className="text-sm text-gray-500">15-day free trial, no credit card required.</p>
            </div>
             <div className="mt-20 text-center">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Trusted by 47 municipalities including</p>
                <div className="mt-6 flex justify-center items-center gap-8 lg:gap-12 grayscale">
                    <Building className="w-24 h-10 text-gray-400" />
                    <p className="text-xl font-bold text-gray-400">CityGov</p>
                    <p className="text-xl font-bold text-gray-400">MetroPlan</p>
                    <p className="text-xl font-bold text-gray-400">Urbanis</p>
                </div>
            </div>
          </div>
        </section>

        <section className="w-full py-24 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                  <HardHat className="w-8 h-8" />
                </div>
                <h3 className="text-5xl font-bold font-headline text-[#0F172A]">87%</h3>
                <p className="text-lg text-gray-600 mt-2">Faster Infrastructure Analysis</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                  <Waves className="w-8 h-8" />
                </div>
                <h3 className="text-5xl font-bold font-headline text-[#0F172A]">Real-Time</h3>
                <p className="text-lg text-gray-600 mt-2">Flood Risk Modeling</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-5xl font-bold font-headline text-[#0F172A]">100%</h3>
                <p className="text-lg text-gray-600 mt-2">Satellite Data Accuracy</p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-24">
            <div className="container px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-base font-semibold tracking-wider text-emerald-600 uppercase">AS SEEN IN</p>
                    <div className="mt-6 flex justify-center items-center gap-8 lg:gap-16 grayscale opacity-60">
                        <p className="text-3xl font-bold">Forbes</p>
                        <p className="text-3xl font-bold">Smart Cities Dive</p>
                        <p className="text-3xl font-bold">TechCrunch</p>
                    </div>
                </div>
            </div>
        </section>

      </main>
      <footer className="border-t border-gray-200">
        <div className="container px-4 md:px-6 py-8 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-gray-500">&copy; 2024 City Insights. All rights reserved.</p>
        <nav className="flex gap-4 sm:gap-6 mt-4 sm:mt-0">
          <Link href="#" className="text-sm text-gray-500 hover:text-emerald-500" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-sm text-gray-500 hover:text-emerald-500" prefetch={false}>
            Privacy
          </Link>
        </nav>
        </div>
      </footer>
    </div>
  );
}
