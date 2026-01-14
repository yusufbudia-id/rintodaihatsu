'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
  X,
  ArrowLeft,
  Share2
} from 'lucide-react'
import { useState } from 'react'

// Car data with prices (will be fetched from API in production)
const cars: Record<string, any> = {
  'sigra': {
    name: 'Daihatsu Sigra',
    type: 'LMPV (Low Multi Purpose Vehicle)',
    engine: '1.0L / 1.2L 3-Cylinder',
    capacity: '7 Penumpang',
    segment: 'Keluarga Kecil',
    fuel: 'Bensin',
    power: '67 PS',
    torque: '9.1 kgm',
    transmission: 'Manual / Otomatis',
    prices: [
      { variant: 'Sigra 1.0 M MT', price: 'Rp 139.900.000' },
      { variant: 'Sigra 1.0 X MT', price: 'Rp 143.400.000' },
      { variant: 'Sigra 1.0 X AT', price: 'Rp 154.400.000' },
      { variant: 'Sigra 1.2 R MT', price: 'Rp 147.000.000' },
      { variant: 'Sigra 1.2 R AT', price: 'Rp 160.800.000' }
    ],
    features: [
      '7-Seater Compact MPV',
      'Mesin 3-Silinder Irit BBM',
      'AC Double Blower',
      'Headlamp Projector',
      'Audio 2DIN with Touchscreen'
    ],
    colors: ['Phantom Brown', 'Bronze Mica Metallic', 'Solid Black', 'Classic Silver']
  },
  'xenia': {
    name: 'Daihatsu Xenia',
    type: 'LMPV',
    engine: '1.0L / 1.2L / 1.5L',
    capacity: '7 Penumpang',
    segment: 'Keluarga Modern',
    fuel: 'Bensin',
    power: '78 PS',
    torque: '10.4 kgm',
    transmission: 'Manual / Otomatis',
    prices: [
      { variant: 'Xenia 1.0 M MT', price: 'Rp 183.700.000' },
      { variant: 'Xenia 1.0 M MT DLX', price: 'Rp 190.500.000' },
      { variant: 'Xenia 1.2 R MT', price: 'Rp 200.900.000' },
      { variant: 'Xenia 1.2 R MT DLX', price: 'Rp 206.600.000' },
      { variant: 'Xenia 1.2 R AT DLX', price: 'Rp 222.100.000' },
      { variant: 'Xenia 1.5 R AT', price: 'Rp 231.500.000' }
    ],
    features: [
      '7-Seater Family MPV',
      'Mesin Dual VVT-i',
      'New Design Sporty',
      'Advanced Safety Features',
      'Spacious Cabin'
    ],
    colors: ['Midnight Blue', 'Icy White', 'Solid Black', 'Classic Silver']
  },
  'ayla': {
    name: 'Daihatsu Ayla',
    type: 'City Car',
    engine: '1.0L / 1.2L',
    capacity: '5 Penumpang',
    segment: 'Hemat & Praktis',
    fuel: 'Bensin',
    power: '65 PS',
    torque: '8.6 kgm',
    transmission: 'Manual / Otomatis',
    prices: [
      { variant: 'Ayla 1.0 D M MT', price: 'Rp 113.600.000' },
      { variant: 'Ayla 1.0 M MT', price: 'Rp 116.300.000' },
      { variant: 'Ayla 1.0 X MT', price: 'Rp 123.600.000' },
      { variant: 'Ayla 1.2 R MT', price: 'Rp 148.600.000' },
      { variant: 'Ayla 1.2 R AT', price: 'Rp 161.500.000' },
      { variant: 'Ayla 1.2 R AT Deluxe', price: 'Rp 170.400.000' }
    ],
    features: [
      'City Car Kompak',
      'Mesin Irit BBM',
      'Mudah Diparkir',
      'Desain Modern',
      'Harga Terjangkau'
    ],
    colors: ['Flame Red', 'Icy White', 'Solid Black', 'Classic Silver']
  },
  'sirion': {
    name: 'Daihatsu Sirion',
    type: 'City Car',
    engine: '1.2L',
    capacity: '5 Penumpang',
    segment: 'City Car Trendi',
    fuel: 'Bensin',
    power: '86 PS',
    torque: '11.7 kgm',
    transmission: 'CVT Otomatis',
    prices: [
      { variant: 'Sirion 1.2 CVT', price: 'Rp 207.600.000' },
      { variant: 'Sirion 1.2 CVT Deluxe', price: 'Rp 220.000.000' }
    ],
    features: [
      'Desain Sporty & Trendi',
      'CVT Transmission',
      'Mesin 1NR-VE',
      'LED Headlight',
      'Smart Entry & Push Start'
    ],
    colors: ['Midnight Blue', 'Flame Red', 'Icy White', 'Solid Black']
  },
  'terios': {
    name: 'Daihatsu Terios',
    type: 'SUV',
    engine: '1.5L',
    capacity: '7 Penumpang',
    segment: 'Compact SUV',
    fuel: 'Bensin',
    power: '103 PS',
    torque: '13.9 kgm',
    transmission: 'Manual / Otomatis',
    prices: [
      { variant: 'Terios 1.5 X MT', price: 'Rp 249.400.000' },
      { variant: 'Terios 1.5 X MT DLX', price: 'Rp 261.800.000' },
      { variant: 'Terios 1.5 X AT DLX', price: 'Rp 281.700.000' },
      { variant: 'Terios 1.5 R AT', price: 'Rp 317.400.000' },
      { variant: 'Terios 1.5 R Custom MT', price: 'Rp 327.900.000' },
      { variant: 'Terios 1.5 R Custom AT', price: 'Rp 347.800.000' }
    ],
    features: [
      'Compact SUV Tangguh',
      '4x4 Available',
      'Ground Clearance Tinggi',
      'SUV Design',
      'Fitur Adventure'
    ],
    colors: ['Bronze Mica Metallic', 'Midnight Blue', 'Solid Black', 'Classic Silver']
  },
  'luxio': {
    name: 'Daihatsu Luxio',
    type: 'MPV',
    engine: '1.5L',
    capacity: '7-8 Penumpang',
    segment: 'MPV Premium',
    fuel: 'Bensin',
    power: '97 PS',
    torque: '13.7 kgm',
    transmission: 'Manual / Otomatis',
    prices: [
      { variant: 'Luxio 1.5 D M MT', price: 'Rp 198.400.000' },
      { variant: 'Luxio 1.5 D M MT Deluxe', price: 'Rp 203.000.000' },
      { variant: 'Luxio 1.5 M MT', price: 'Rp 214.900.000' },
      { variant: 'Luxio 1.5 M MT Deluxe', price: 'Rp 219.500.000' },
      { variant: 'Luxio 1.5 M AT', price: 'Rp 231.500.000' }
    ],
    features: [
      'MPV Premium Spacious',
      '8-Seater Available',
      'Luxury Interior',
      'Comfortable Ride',
      'Business & Family'
    ],
    colors: ['Midnight Blue', 'Icy White', 'Solid Black', 'Classic Silver']
  },
  'gran-max-pu': {
    name: 'Daihatsu Gran Max PU',
    type: 'Pick Up',
    engine: '1.3L / 1.5L',
    capacity: '2-3 Penumpang',
    segment: 'Niaga',
    fuel: 'Bensin',
    power: '88 PS',
    torque: '11.7 kgm',
    transmission: 'Manual',
    prices: [
      { variant: 'Gran Max PU 1.3 Standard', price: 'Rp 146.900.000' },
      { variant: 'Gran Max PU 1.3 Flat Deck', price: 'Rp 149.800.000' },
      { variant: 'Gran Max PU 1.3 3-Way Deck', price: 'Rp 151.900.000' },
      { variant: 'Gran Max PU 1.5 Standard', price: 'Rp 153.900.000' },
      { variant: 'Gran Max PU 1.5 Flat Deck', price: 'Rp 156.800.000' },
      { variant: 'Gran Max PU 1.5 3-Way Deck', price: 'Rp 158.800.000' }
    ],
    features: [
      'Pick Up Niaga',
      'Kapasitas Muat Besar',
      'Mesin Tangguh',
      'Bodi Kokoh',
      'Harga Kompetitif'
    ],
    colors: ['Solid White', 'Classic Silver']
  },
  'gran-max-mb': {
    name: 'Daihatsu Gran Max MB',
    type: 'Minibus',
    engine: '1.3L / 1.5L',
    capacity: '7-10 Penumpang',
    segment: 'Niaga & Keluarga',
    fuel: 'Bensin',
    power: '88 PS',
    torque: '11.7 kgm',
    transmission: 'Manual',
    prices: [
      { variant: 'Gran Max MB 1.3 D', price: 'Rp 163.200.000' },
      { variant: 'Gran Max MB 1.3 PS', price: 'Rp 171.100.000' },
      { variant: 'Gran Max MB 1.3 FD', price: 'Rp 177.700.000' },
      { variant: 'Gran Max MB 1.5 D', price: 'Rp 177.300.000' },
      { variant: 'Gran Max MB 1.5 PS', price: 'Rp 185.200.000' },
      { variant: 'Gran Max MB 1.5 FD', price: 'Rp 191.700.000' }
    ],
    features: [
      'Minibus Multifungsi',
      'Hingga 10 Kursi',
      'Mesin Tangguh',
      'Ideal untuk Angkutan',
      'Bodi Kokoh'
    ],
    colors: ['Solid White', 'Classic Silver']
  }
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const scrollToSection = (sectionId: string) => {
    window.location.href = `/#${sectionId}`
    setIsMobileMenuOpen(false)
  }
  
  const { slug: carSlug } = await params
  const car = cars[carSlug]

  if (!car) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Car className="h-20 w-20 text-blue-700 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Produk Tidak Ditemukan</h1>
          <p className="text-gray-600 mb-6">Maaf, produk yang Anda cari tidak tersedia.</p>
          <Button
            onClick={() => window.location.href = '/'}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    )
  }

  const handleWhatsAppClick = (variant: string, price: string) => {
    const message = `Halo Rinto, saya ingin info lebih lanjut dan penawaran untuk ${car.name} ${variant} - ${price}`
    const whatsappUrl = `https://wa.me/6281393302449?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-gray-100">
      {/* Header */}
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
              <a
                href="/#produk"
                className="relative group text-sm font-bold transition-all duration-300 text-gray-700 hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Produk & Harga</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </a>
              <a
                href="/#promo"
                className="relative group text-sm font-bold transition-all duration-300 text-gray-700 hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Promo</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </a>
              <a
                href="/#testimoni"
                className="relative group text-sm font-bold transition-all duration-300 text-gray-700 hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Testimoni</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </a>
              <a
                href="/#kontak"
                className="relative group text-sm font-bold transition-all duration-300 text-gray-700 hover:text-blue-700 hover:-translate-y-0.5"
              >
                <span className="relative z-10 pb-1">Kontak</span>
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
              </a>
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
                      <a
                        href="/#produk"
                        onClick={() => toggleMobileMenu()}
                        className="relative group text-base font-semibold transition-all duration-300 text-gray-700 hover:text-blue-700 hover:-translate-y-0.5"
                      >
                        <span className="relative z-10 pb-1">Produk & Harga</span>
                        <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full -translate-x-1/2"></div>
                      </a>
                      <a
                        href="/#promo"
                        onClick={() => toggleMobileMenu()}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Promo
                      </a>
                      <a
                        href="/#testimoni"
                        onClick={() => toggleMobileMenu()}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Testimoni
                      </a>
                      <a
                        href="/#kontak"
                        onClick={() => toggleMobileMenu()}
                        className="text-left px-4 py-3 text-base font-semibold text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        Kontak
                      </a>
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

      {/* Main Content */}
      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-8">
            <a href="/" className="text-blue-700 hover:text-blue-600 transition-colors">
              Beranda
            </a>
            <span className="text-gray-400">/</span>
            <a href="/#produk" className="text-blue-700 hover:text-blue-600 transition-colors">
              Produk
            </a>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{car.name}</span>
          </div>

          {/* Product Header */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-2xl p-8 mb-8 shadow-2xl border border-blue-800">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                      {car.name}
                    </h1>
                    <Badge className="bg-blue-950 text-white text-sm px-3 py-1 border border-blue-800">
                      {car.segment}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setShowContactForm(!showContactForm)}
                      variant="outline"
                      className="border-blue-700 text-blue-700 hover:bg-blue-900 hover:text-white"
                    >
                      <ArrowUp className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
                <p className="text-blue-100 text-lg mb-4">{car.type}</p>
                <div className="flex flex-wrap gap-3">
                  {['Tersedia Dealer Resmi', 'Garansi Resmi', 'After Sales Terpercaya'].map((feature, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-950/50 text-blue-200 border-blue-700">
                      <Shield className="h-3 w-3 mr-1" />
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-950 to-blue-800 rounded-xl p-6 shadow-xl">
                <div className="text-center">
                  <MessageCircle className="h-8 w-8 text-white mx-auto mb-2" />
                  <p className="text-blue-100 text-sm mb-2">Hubungi Rinto</p>
                  <a
                    href="https://wa.me/6281393302449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white hover:bg-gray-100 text-blue-900 font-bold px-6 py-3 rounded-lg transition-colors shadow-lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2 inline" />
                    WhatsApp Sekarang
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Specifications */}
              <Card className="bg-white border border-gray-200 hover:border-blue-900 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-2xl flex items-center gap-3">
                      <Gauge className="h-6 w-6 text-blue-900" />
                      Spesifikasi Teknis
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Mesin</p>
                      <p className="text-gray-700 font-medium">{car.engine}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Daya Maksimum</p>
                      <p className="text-gray-700 font-medium">{car.power}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Torsi</p>
                      <p className="text-gray-700 font-medium">{car.torque}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Transmisi</p>
                      <p className="text-gray-700 font-medium">{car.transmission}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Bahan Bakar</p>
                      <p className="text-gray-700 font-medium">{car.fuel}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-900 text-sm font-semibold mb-2">Kapasitas</p>
                      <p className="text-gray-700 font-medium">{car.capacity}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="bg-white border border-gray-200 hover:border-blue-900 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-2xl flex items-center gap-3">
                      <Check className="h-6 w-6 text-blue-900" />
                      Fitur Unggulan
                    </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {car.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="bg-blue-50 rounded-full p-1 mt-1">
                          <Check className="h-4 w-4 text-blue-900 flex-shrink-0" />
                        </div>
                        <span className="text-gray-900 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Colors */}
              <Card className="bg-white border border-gray-200 hover:border-blue-900 hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-2xl flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></div>
                      Pilihan Warna
                    </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {car.colors.map((color, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:border-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        {color}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Price List */}
              <Card className="bg-white border border-gray-200 hover:border-blue-600 hover:shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-2xl flex items-center gap-3">
                      <Gauge className="h-6 w-6 text-blue-700" />
                      Daftar Harga
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Harga on the road & sudah termasuk asuransi
                    </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {car.prices.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => setSelectedPrice(index)}
                        className={`bg-white border-2 rounded-xl p-4 transition-all cursor-pointer hover:border-blue-900 hover:shadow-lg ${
                          selectedPrice === index ? 'border-blue-900 bg-blue-50 shadow-lg' : 'border-gray-200'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex-1">
                            <p className="text-gray-900 font-bold text-lg">{item.variant}</p>
                            <Badge className="bg-blue-900 text-white text-xs mt-2 inline-block">
                              Ready Stock
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-blue-900 font-bold text-2xl">{item.price}</p>
                            <Button
                              onClick={() => handleWhatsAppClick(item.variant, item.price)}
                              className="mt-2 bg-blue-900 hover:bg-blue-800 text-white"
                            >
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Pesan
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-4 text-center">
                    *Harga dapat berubah sewaktu-waktu. Hubungi Rinto untuk informasi harga terbaru.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Sales Contact */}
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-xl">
                      Informasi Kontak
                    </CardTitle>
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
                      +62 813-9330-2449
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Why Choose Us */}
              <Card className="bg-white border border-gray-200">
                <CardHeader>
                    <CardTitle className="text-gray-900 text-xl">
                      Kenapa Pilih Kami?
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-semibold">Dealer Resmi</p>
                      <p className="text-gray-600 text-sm">Jaminan keaslian & kualitas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-semibold">Proses Cepat</p>
                      <p className="text-gray-600 text-sm">Pengajuan kredit cepat disetujui</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 font-semibold">After Sales</p>
                      <p className="text-gray-600 text-sm">Pelayanan purna jual terjamin</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Promo Alert */}
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
                <CardContent className="p-4">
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

          {/* Back Button */}
          <div className="text-center mt-8">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Beranda
            </Button>
          </div>
        </div>
      </main>

      {/* Footer - Blue Dongker */}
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

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/6281393302449"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50"
        aria-label="Chat via WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </a>
    </div>
  )
}
