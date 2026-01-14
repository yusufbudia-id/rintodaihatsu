'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  Car, 
  Star, 
  Check, 
  Award, 
  Clock, 
  HeadphonesIcon, 
  MessageCircle, 
  ArrowUp,
  Shield,
  Gauge,
  Menu,
  X
} from 'lucide-react'

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('beranda')
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  })

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, phone, message } = formData
    const whatsappNumber = '6281393302449'
    const whatsappMessage = `Halo Rinto, saya ${name} (${phone}). ${message}`
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank')
  }

  const cars = [
    {
      slug: 'sigra',
      name: 'Daihatsu Sigra',
      type: 'LMPV (Low Multi Purpose Vehicle)',
      engine: '1.0L / 1.2L 3-Cylinder',
      capacity: '7 Penumpang',
      segment: 'Keluarga Kecil',
      price: 'Mulai Rp 139.900.000',
      image: '/images/sigra.jpg'
    },
    {
      slug: 'xenia',
      name: 'Daihatsu Xenia',
      type: 'LMPV',
      engine: '1.0L / 1.2L / 1.5L',
      capacity: '7 Penumpang',
      segment: 'Keluarga Modern',
      price: 'Mulai Rp 183.700.000',
      image: '/images/xenia.jpg'
    },
    {
      slug: 'ayla',
      name: 'Daihatsu Ayla',
      type: 'City Car',
      engine: '1.0L / 1.2L',
      capacity: '5 Penumpang',
      segment: 'Hemat & Praktis',
      price: 'Mulai Rp 113.600.000',
      image: '/images/ayla.png'
    },
    {
      slug: 'sirion',
      name: 'Daihatsu Sirion',
      type: 'City Car',
      engine: '1.2L',
      capacity: '5 Penumpang',
      segment: 'City Car Trendi',
      price: 'Mulai Rp 207.600.000',
      image: '/images/sirion.png'
    },
    {
      slug: 'terios',
      name: 'Daihatsu Terios',
      type: 'SUV',
      engine: '1.5L',
      capacity: '7 Penumpang',
      segment: 'Compact SUV',
      price: 'Mulai Rp 249.400.000',
      image: '/images/terios.png'
    },
    {
      slug: 'luxio',
      name: 'Daihatsu Luxio',
      type: 'MPV',
      engine: '1.5L',
      capacity: '7-8 Penumpang',
      segment: 'MPV Premium',
      price: 'Mulai Rp 198.400.000',
      image: '/images/luxio.png'
    },
    {
      slug: 'gran-max-pu',
      name: 'Daihatsu Gran Max PU',
      type: 'Pick Up',
      engine: '1.3L / 1.5L',
      capacity: '2-3 Penumpang',
      segment: 'Niaga',
      price: 'Mulai Rp 146.900.000',
      image: '/images/granmaxpu.jpeg'
    },
    {
      slug: 'gran-max-mb',
      name: 'Daihatsu Gran Max MB',
      type: 'Minibus',
      engine: '1.3L / 1.5L',
      capacity: '7-10 Penumpang',
      segment: 'Niaga & Keluarga',
      price: 'Mulai Rp 163.200.000',
      image: '/images/minibus.jpg'
    }
  ]

  const promos = [
    {
      title: 'Diskon DP',
      description: 'Diskon DP hingga Rp 10 Juta',
      highlight: 'HEMAT BESAR'
    },
    {
      title: 'Cicilan Ringan',
      description: 'Cicilan mulai Rp 3 Jutaan',
      highlight: 'TERJANGKAU'
    },
    {
      title: 'Bonus Aksesoris',
      description: 'Gratis aksesoris premium',
      highlight: 'MENARIK'
    },
    {
      title: 'Cashback',
      description: 'Cashback spesial hingga Rp 15 Juta',
      highlight: 'LIMITED'
    }
  ]

  const testimonials = [
    {
      name: 'Budi Santoso',
      city: 'Jakarta',
      rating: 5,
      comment: 'Pelayanan Pak Rinto sangat memuaskan. Proses pembelian mobil Daihatsu Sigra berjalan cepat dan mudah. Sangat recommended!'
    },
    {
      name: 'Siti Rahayu',
      city: 'Bekasi',
      rating: 5,
      comment: 'Saya membeli Daihatsu Xenia untuk keluarga. Pak Rinto membantu dengan sabar dan memberikan penawaran terbaik. Terima kasih!'
    },
    {
      name: 'Agus Pratama',
      city: 'Tangerang',
      rating: 5,
      comment: 'Dealer resmi yang terpercaya. Unit Daihatsu Terios saya dikondisikan dengan sempurna. After sales service juga sangat baik.'
    },
    {
      name: 'Dewi Lestari',
      city: 'Depok',
      rating: 5,
      comment: 'Beli mobil jadi mudah bersama Rinto. Dapat promo menarik dan pelayanan profesional. Pasti akan rekomen ke teman-teman.'
    },
    {
      name: 'Eko Wijaya',
      city: 'Bogor',
      rating: 5,
      comment: 'Proses kredit cepat disetujui. Pak Rinto sangat membantu dari awal sampai akhir. Sangat puas dengan pelayanannya!'
    },
    {
      name: 'Maya Sari',
      city: 'Cikarang',
      rating: 5,
      comment: 'Daihatsu Ayla impian saya akhirnya terwujud berkat bantuan Rinto. Harga kompetitif dan pelayanan ramah.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-gray-100">
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="relative group"
              >
                <img
                  src="/logo-header.png"
                  alt="Daihatsu SahabatQu"
                  className="h-10 w-auto transition-transform group-hover:scale-105"
                />
              </a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => scrollToSection('beranda')}
                className="relative group text-sm font-normal hover:font-bold transition-all duration-300 text-black hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Beranda</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </button>
              <button
                onClick={() => scrollToSection('produk')}
                className="relative group text-sm font-normal hover:font-bold transition-all duration-300 text-black hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Produk & Harga</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </button>
              <button
                onClick={() => scrollToSection('promo')}
                className="relative group text-sm font-normal hover:font-bold transition-all duration-300 text-black hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Promo</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </button>
              <button
                onClick={() => scrollToSection('testimoni')}
                className="relative group text-sm font-normal hover:font-bold transition-all duration-300 text-black hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Testimoni</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </button>
              <button
                onClick={() => scrollToSection('kontak')}
                className="relative group text-sm font-normal hover:font-bold transition-all duration-300 text-black hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Kontak</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </button>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-lg border border-blue-200/50">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-blue-700">Dealer Resmi Daihatsu</span>
              </div>
              <a
                href="https://wa.me/6281393302449"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleMobileMenu}
                className="bg-gray-900 hover:bg-gray-800 text-white p-2 rounded-lg transition-colors"
                aria-label="Menu"
              >
                <Menu className="h-6 w-6" />
              </button>
              <a
                href="https://wa.me/6281393302449"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
              <div className="fixed inset-0 bg-black/50 z-50" onClick={toggleMobileMenu}>
                <div className="fixed top-16 left-0 right-0 bg-white shadow-2xl z-50">
                  <div className="flex flex-col p-6 gap-4 max-h-[calc(100vh-4rem)] overflow-y-auto max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-gray-900">Menu</h3>
                      <button onClick={toggleMobileMenu} className="bg-gray-100 hover:bg-gray-200 text-gray-900 p-2 rounded-lg">
                        <X className="h-6 w-6" />
                      </button>
                    </div>
                    <div className="flex flex-col gap-4">
                      <button
                        onClick={() => {scrollToSection('beranda'); toggleMobileMenu()}}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Beranda
                      </button>
                      <button
                        onClick={() => {scrollToSection('produk'); toggleMobileMenu()}}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Produk & Harga
                      </button>
                      <button
                        onClick={() => {scrollToSection('promo'); toggleMobileMenu()}}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Promo
                      </button>
                      <button
                        onClick={() => {scrollToSection('testimoni'); toggleMobileMenu()}}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Testimoni
                      </button>
                      <button
                        onClick={() => {scrollToSection('kontak'); toggleMobileMenu()}}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Kontak
                      </button>
                      <div className="border-t border-gray-200 pt-4 mt-2">
                        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-lg border border-blue-200/50">
                          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                          <span className="text-sm font-bold text-blue-700">Dealer Resmi Daihatsu</span>
                        </div>
                      </div>
                      <a
                        href="https://wa.me/6281393302449"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg text-sm font-bold transition-colors shadow-lg"
                      >
                        <MessageCircle className="h-5 w-5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      <section id="beranda" className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-white via-blue-50/50 to-gray-50/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-200/10 rounded-full blur-3xl -ml-36 -mb-36 animate-pulse-slow-delay"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            <div className="flex-1 text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight animate-slide-up">
                Solusi Mobil Impian
                <span className="text-blue-600">Bersama Rinto</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl animate-fade-in-up">
                Dapatkan harga terbaik, promo menarik, dan pelayanan terpercaya untuk keluarga Anda.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <a
                  href="https://wa.me/6281393302449"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105 border border-green-500/50 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"></div>
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-30"></div>
                      <MessageCircle className="relative z-10 h-5 w-5 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="font-medium">Hubungi via WhatsApp</span>
                  </div>
                </a>
                <button
                  onClick={() => scrollToSection('produk')}
                  className="group relative inline-flex items-center gap-3 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-gray-50 text-blue-700 px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105 border-2 border-gray-200 hover:border-blue-600 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-50/50 transition-colors"></div>
                  <div className="relative z-10 flex items-center gap-3">
                    <Car className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">Lihat Produk</span>
                  </div>
                </button>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-6 animate-fade-in-up">
                <div className="relative group flex items-center gap-2 text-gray-700">
                  <div className="relative">
                    <div className="absolute inset-0 bg-green-500 rounded-full scale-0 group-hover:scale-150 opacity-50 transition-all duration-500"></div>
                    <Check className="relative z-10 h-4 w-4 text-green-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-sm font-bold text-gray-900 tracking-wide group-hover:text-blue-700 transition-colors">Dealer Resmi</span>
                </div>
                <div className="relative group flex items-center gap-2 text-gray-700">
                  <div className="relative">
                    <div className="absolute inset-0 bg-green-500 rounded-full scale-0 group-hover:scale-150 opacity-50 transition-all duration-500"></div>
                    <Check className="relative z-10 h-4 w-4 text-green-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-sm font-bold text-gray-900 tracking-wide group-hover:text-blue-700 transition-colors">Garansi Resmi</span>
                </div>
                <div className="relative group flex items-center gap-2 text-gray-700">
                  <div className="relative">
                    <div className="absolute inset-0 bg-green-500 rounded-full scale-0 group-hover:scale-150 opacity-50 transition-all duration-500"></div>
                    <Check className="relative z-10 h-4 w-4 text-green-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-sm font-bold text-gray-900 tracking-wide group-hover:text-blue-700 transition-colors">After Sales</span>
                </div>
              </div>
            </div>

            <div className="flex-1 relative flex justify-center items-center order-first lg:order-last mb-8 lg:mb-0">
              <div className="relative w-full max-w-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 to-blue-300/20 rounded-3xl blur-2xl"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-blue-100/20 to-white/10 rounded-3xl blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="absolute inset-0 border-2 border-white/30 rounded-3xl pointer-events-none"></div>
                  
                  <img
                    src="/mobil-daihatsu.jpg"
                    alt="Daihatsu Mobil"
                    className="w-full h-auto rounded-3xl shadow-2xl object-contain"
                    style={{ maxHeight: '550px' }}
                  />
                  
                  <div className="absolute -top-2 -left-2 w-12 h-12 border-t-2 border-l-2 border-blue-200/50 rounded-tl-xl"></div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 border-t-2 border-r-2 border-blue-200/50 rounded-tr-xl"></div>
                  <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b-2 border-l-2 border-blue-200/50 rounded-bl-xl"></div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 border-b-2 border-r-2 border-blue-200/50 rounded-br-xl"></div>
                </div>
                
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-2xl shadow-lg backdrop-blur-sm"></div>
                <div className="absolute top-1/3 -left-8 w-12 h-12 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-2xl shadow-lg backdrop-blur-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="produk" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Katalog Produk
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Jelajahi koleksi Daihatsu kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:border-blue-900 hover:shadow-2xl transition-all group">
                <CardContent className="p-8">
                  {/* Car Image */}
                  <div className="relative mb-6 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-white">
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{car.name}</h3>
                      <Badge variant="secondary" className="bg-blue-900 text-white border-blue-900 inline-block">
                        {car.segment}
                      </Badge>
                    </div>
                    <Car className="h-8 w-8 text-blue-900 group-hover:scale-110 transition-transform" />
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-base text-gray-600">{car.type}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-start gap-2">
                        <span className="text-sm text-gray-900 font-bold">Mesin</span>
                        <span className="text-sm text-gray-600">{car.engine}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-sm text-gray-900 font-bold">Kapasitas</span>
                        <span className="text-sm text-gray-600">{car.capacity}</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-blue-900">{car.price}</span>
                        <Button
                          onClick={() => window.location.href = `/produk/${car.slug}`}
                          className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 hover:scale-105 transition-transform"
                        >
                          Detail
                        </Button>
                      </div>
                    </div>

                    <Button
                      onClick={() => window.open('https://wa.me/6281393302449?text=' + encodeURIComponent(`Halo Rinto, saya ingin info harga dan promo untuk ${car.name}`), '_blank')}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 transition-colors group-hover:bg-blue-900 group-hover:text-white"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <MessageCircle className="h-5 w-5" />
                        <span>Tanya Harga</span>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="promo" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Promo Spesial Daihatsu
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Jangan lewatkan promo menarik dari kami untuk memiliki mobil Daihatsu impian Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promos.map((promo, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-600 to-blue-700 border-2 border-blue-600 text-white hover:border-blue-800 hover:shadow-2xl transition-all hover:scale-105">
                <CardContent className="p-6 text-center h-full flex flex-col">
                  <Badge className="self-center bg-blue-950 text-white font-bold mb-4">
                    {promo.highlight}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-3">{promo.title}</h3>
                  <p className="text-blue-100 mb-6 flex-grow">{promo.description}</p>
                  <Button
                    onClick={() => window.open('https://wa.me/6281393302449?text=' + encodeURIComponent('Halo Rinto, saya ingin info promo ' + promo.title), '_blank')}
                    className="w-full bg-white hover:bg-gray-100 text-blue-900 font-bold py-3 transition-colors hover:scale-105"
                  >
                    Klaim Promo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
              <CardContent className="p-8">
                  <div className="flex items-start gap-3">
                    <Star className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-bold mb-1">Promo Spesial!</p>
                      <p className="text-gray-600 text-sm">
                        Diskon DP hingga Rp 10 Juta & cicilan mulai Rp 3 Jutaan. Tanyakan sekarang!
                      </p>
                    </div>
                  </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="testimoni" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Testimoni Pelanggan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Apa kata pelanggan tentang pelayanan Rinto Sales Daihatsu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:border-blue-600 hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.city}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="kontak" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Siap membantu Anda menemukan mobil Daihatsu yang tepat
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-white border border-gray-200">
              <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center py-4 border-b border-gray-200">
                  <p className="text-gray-600 text-sm mb-2">Nama Sales</p>
                  <p className="text-gray-900 font-bold text-xl">Rinto</p>
                </div>
                <div className="text-center py-4">
                  <p className="text-gray-600 text-sm mb-2">WhatsApp</p>
                  <a
                    href="https://wa.me/6281393302449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors shadow-lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2 inline" />
                    WhatsApp Sekarang
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200">
              <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Kirim Pesan</CardTitle>
                  <p className="text-gray-600 text-sm">Isi form di bawah ini dan kami akan segera menghubungi Anda</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-gray-900 font-medium">Nama</Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      placeholder="Nama Anda"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-gray-900 font-medium">No HP</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      placeholder="08xxxxxxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-gray-900 font-medium">Pesan</Label>
                    <Textarea
                      id="message"
                      required
                      placeholder="Tulis pesan Anda di sini..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-1 min-h-[120px] bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-6"
                  >
                    Kirim Pesan via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-blue-900 via-blue-950 to-blue-900 border-t border-blue-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-2">Dealer Resmi Daihatsu - Sales: Rinto</h3>
            <p className="text-blue-200 mb-4">Dealer Resmi Daihatsu - Pelayanan Terpercaya</p>
            <div className="flex items-center justify-center gap-4 text-sm text-blue-200 mb-6">
              <span>📍 Jabodetabek</span>
              <span>📞 +62 813-9330-2449</span>
            </div>
            <p className="text-blue-300 text-sm">
              © 2025 Rinto Sales Daihatsu. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/6281393302449"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50"
        aria-label="Chat via WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </a>

      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
