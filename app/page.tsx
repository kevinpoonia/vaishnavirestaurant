"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Star,
  Clock,
  Users,
  Phone,
  Mail,
  MapPin,
  Award,
  Heart,
  Utensils,
  Camera,
  Send,
  Menu,
  X,
} from "lucide-react"
import { WhatsAppOrderModal } from "@/components/whatsapp-order-modal"
import { LocationsModal } from "@/components/locations-modal"

// Sample menu data
const menuItems = [
  {
    id: 1,
    name: "Dal Makhani",
    description: "Creamy black lentils cooked with butter and aromatic spices",
    price: "₹180",
    image: "/dal-makhani.png",
    category: "Main Course",
    rating: 4.8,
    prepTime: "25 min",
    serves: "2-3",
    isSpecial: true,
  },
  {
    id: 2,
    name: "Butter Paneer Masala",
    description: "Tender paneer in rich tomato and cream gravy",
    price: "₹260",
    image: "/butter-chicken-curry.png",
    category: "Main Course",
    rating: 4.9,
    prepTime: "30 min",
    serves: "2-3",
    isSpecial: false,
  },
  {
    id: 3,
    name: "Paneer Tikka",
    description: "Grilled cottage cheese marinated in spices and yogurt",
    price: "₹160",
    image: "/grilled-paneer-tikka.png",
    category: "Starter",
    rating: 4.7,
    prepTime: "20 min",
    serves: "2",
    isSpecial: false,
  },
  {
    id: 4,
    name: "Paneer Biryani",
    description: "Fragrant basmati rice with tender paneer and aromatic spices",
    price: "₹220",
    image: "/chicken-biryani.png",
    category: "Rice",
    rating: 4.9,
    prepTime: "45 min",
    serves: "2-3",
    isSpecial: true,
  },
  {
    id: 5,
    name: "Tandoori Naan",
    description: "Fresh baked bread from tandoor oven",
    price: "₹40",
    image: "/naan-bread-tandoor.png",
    category: "Bread",
    rating: 4.6,
    prepTime: "10 min",
    serves: "1",
    isSpecial: false,
  },
  {
    id: 6,
    name: "Sweet Lassi",
    description: "Traditional yogurt drink - sweet or salty",
    price: "₹60",
    image: "/indian-lassi-drink.png",
    category: "Beverage",
    rating: 4.5,
    prepTime: "5 min",
    serves: "1",
    isSpecial: false,
  },
]

// Gallery images
const galleryImages = [
  { id: 1, src: "/dal-makhani.png", title: "Dal Makhani", category: "Main Course" },
  { id: 2, src: "/butter-chicken-curry.png", title: "Butter Chicken", category: "Main Course" },
  { id: 3, src: "/grilled-paneer-tikka.png", title: "Paneer Tikka", category: "Starter" },
  { id: 4, src: "/chicken-biryani.png", title: "Chicken Biryani", category: "Rice" },
  { id: 5, src: "/naan-bread-tandoor.png", title: "Tandoori Naan", category: "Bread" },
  { id: 6, src: "/indian-lassi-drink.png", title: "Sweet Lassi", category: "Beverage" },
]

export default function HomePage() {
  const [selectedDish, setSelectedDish] = useState<(typeof menuItems)[0] | null>(null)
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false)
  const [isLocationsModalOpen, setIsLocationsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All Items")
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false) // State for mobile menu

  const handleOrderClick = (dish: (typeof menuItems)[0]) => {
    setSelectedDish(dish)
    setIsWhatsAppModalOpen(true)
  }

  const categories = ["All Items", ...new Set(menuItems.map((item) => item.category))]

  const filteredMenuItems =
    selectedCategory === "All Items" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false) // Close mobile menu after navigating
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you ${contactForm.name}! Your message has been sent. We'll get back to you soon.`)
    setContactForm({ name: "", email: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Modern Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-500 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          {/* Top Contact Strip */}
          <div className="flex flex-wrap items-center justify-between py-2 text-xs sm:text-sm text-gray-600 border-b border-gray-200">
            <div className="flex flex-wrap items-center gap-2 sm:gap-6">
              <div className="flex items-center gap-1 sm:gap-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600" />
                <span>+919211646151</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600" />
                <span>vaishnavirestaurant1@gmail.com</span>
              </div>
              <button
                onClick={() => setIsLocationsModalOpen(true)}
                className="flex items-center gap-1 sm:gap-2 hover:text-orange-600 transition-colors cursor-pointer"
              >
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600" />
                <span>Locations</span>
              </button>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <span className="text-orange-600 font-semibold">Follow Us:</span>
              <div className="flex gap-1 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
                  <span className="text-white text-xs font-bold">f</span>
                </div>
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-pink-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-700 transition-colors">
                  <span className="text-white text-xs font-bold">@</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Utensils className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Heart className="h-3 w-3 text-white fill-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Vaishnavi Restaurant
                </h1>
                <p className="text-sm text-gray-600 font-medium">India ka Taste</p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                Contact
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <Button
                onClick={() => scrollToSection("menu")}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-4 py-2 rounded-full shadow-lg text-sm"
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                Order
              </Button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-orange-600 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Desktop CTA Button */}
            <Button
              onClick={() => scrollToSection("menu")}
              className="hidden md:flex bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-6 py-2 rounded-full shadow-lg"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Quick Order
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white py-4 shadow-md">
            <div className="flex flex-col items-center space-y-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors w-full py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors w-full py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors w-full py-2"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors w-full py-2"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors w-full py-2"
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-12 md:py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              <div className="space-y-2 md:space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <Award className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                  <span className="text-orange-600 font-semibold text-base md:text-lg">Authentic Since 1995</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                  Taste the
                  <span className="block text-transparent bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text">
                    Real India
                  </span>
                </h1>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  Experience authentic Indian flavors crafted with traditional recipes, fresh ingredients, and lots of
                  love. Every dish tells a story of our rich culinary heritage.
                </p>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Button
                  size="lg"
                  onClick={() => scrollToSection("menu")}
                  className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg text-base"
                >
                  Explore Menu
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("gallery")}
                  className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full bg-transparent text-base"
                >
                  View Gallery
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 md:gap-6 pt-4 md:pt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">25+</div>
                  <div className="text-xs md:text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">50+</div>
                  <div className="text-xs md:text-sm text-gray-600">Dishes Available</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">10k+</div>
                  <div className="text-xs md:text-sm text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>

            {/* Right Content - Food Images */}
            <div className="relative mt-8 lg:mt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="/dal-makhani.png"
                    alt="Dal Makhani"
                    className="w-full h-36 md:h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  />
                  <img
                    src="/naan-bread-tandoor.png"
                    alt="Tandoori Naan"
                    className="w-full h-24 md:h-32 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  />
                </div>
                <div className="space-y-4 pt-4 md:pt-8">
                  <img
                    src="/chicken-biryani.png"
                    alt="Chicken Biryani"
                    className="w-full h-24 md:h-32 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  />
                  <img
                    src="/butter-chicken-curry.png"
                    alt="Butter Chicken"
                    className="w-full h-36 md:h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  />
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 bg-green-500 text-white px-3 py-1 md:px-4 md:py-2 rounded-full font-semibold shadow-lg text-sm md:text-base">
                ⭐ 4.8 Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">About Vaishnavi Restaurant</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the story behind our authentic Indian cuisine and traditional cooking methods
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800">Our Story</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Founded in 1995, Vaishnavi Restaurant has been serving authentic Indian cuisine for over 25 years. What started as
                a small family restaurant has grown into a beloved dining destination, known for our traditional recipes
                and warm hospitality.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Our chefs use only the finest ingredients and time-honored cooking techniques to create dishes that
                transport you to the heart of India. Every meal is prepared with love and attention to detail.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="text-center p-3 md:p-4 bg-orange-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-orange-600">25+</div>
                  <div className="text-xs md:text-sm text-gray-600">Years of Excellence</div>
                </div>
                <div className="text-center p-3 md:p-4 bg-orange-50 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-orange-600">3</div>
                  <div className="text-xs md:text-sm text-gray-600">Locations</div>
                </div>
              </div>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <img
                src="/indian-thali-spread.png"
                alt="Traditional Indian Thali"
                className="rounded-lg shadow-xl w-full h-64 md:h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Utensils className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600 text-sm md:text-base">
                We use only the freshest and highest quality ingredients in all our dishes.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <MessageCircle className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">WhatsApp Ordering</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Quick and easy ordering through WhatsApp for your convenience.
              </p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Award className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">Award Winning</h3>
              <p className="text-gray-600 text-sm md:text-base">
                Recognized for our authentic taste and exceptional service quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">Our Signature Menu</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our carefully curated selection of authentic Indian dishes, each prepared with traditional
              recipes and modern presentation.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12">
            {categories.map((category) => (
              <Badge
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 md:px-6 md:py-3 text-xs md:text-sm font-semibold cursor-pointer transition-colors ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700"
                    : "border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white bg-transparent"
                }`}
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredMenuItems.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white rounded-2xl group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {item.isSpecial && (
                    <Badge className="absolute top-2 left-2 md:top-3 md:left-3 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs md:text-sm">
                      Chef's Special
                    </Badge>
                  )}
                  <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 md:px-3 md:py-1 flex items-center gap-1 text-xs md:text-sm">
                    <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{item.rating}</span>
                  </div>
                </div>

                <CardHeader className="pb-2 md:pb-3">
                  <div className="flex justify-between items-start mb-1 md:mb-2">
                    <CardTitle className="text-lg md:text-xl text-gray-800 font-bold">{item.name}</CardTitle>
                    <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                      {item.price}
                    </span>
                  </div>
                  <CardDescription className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-2 md:pb-3">
                  <div className="flex items-center justify-between text-xs md:text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 md:h-4 md:w-4 text-orange-500" />
                      <span>{item.prepTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 md:h-4 md:w-4 text-orange-500" />
                      <span>Serves {item.serves}</span>
                    </div>
                    <Badge variant="outline" className="text-xs border-orange-200 text-orange-600">
                      {item.category}
                    </Badge>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    onClick={() => handleOrderClick(item)}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order via WhatsApp
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">Food Gallery</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Take a visual journey through our delicious offerings and restaurant ambiance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Camera className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-1 md:mb-2" />
                    <h3 className="text-base md:text-lg font-semibold">{image.title}</h3>
                    <p className="text-xs md:text-sm opacity-90">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">Contact Us</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with us for reservations, catering, or any questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Send us a Message</h3>
              <form onSubmit={handleContactSubmit} className="space-y-3 md:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                    placeholder="Your message..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold py-2 md:py-3 rounded-lg text-sm"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Get in Touch</h3>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-base md:text-lg">Phone</h4>
                      <p className="text-gray-600 text-sm md:text-base">+919211646151</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-base md:text-lg">Email</h4>
                      <p className="text-gray-600 text-sm md:text-base">vaishnavirestaurant1@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-base md:text-lg">Location</h4>
                      <p className="text-gray-600 text-sm md:text-base">B41 Sector 63A, noida</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-base md:text-lg">Hours</h4>
                      <p className="text-gray-600 text-sm md:text-base">11:45 AM - 11:45 PM (Daily)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-2xl text-white">
                <h4 className="text-xl font-bold mb-2">Quick Order via WhatsApp</h4>
                <p className="mb-4 opacity-90 text-sm">
                  Skip the wait! Order directly through WhatsApp for faster service.
                </p>
                <Button
                  onClick={() => window.open("https://wa.me/919211646151", "_blank")}
                  className="bg-white text-green-600 hover:bg-gray-100 font-semibold text-sm"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Ready to Experience Authentic Indian Flavors?</h3>
          <p className="text-base md:text-xl mb-6 md:mb-8 opacity-90">
            Order now through WhatsApp and get your favorite dishes delivered fresh to your doorstep!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-base md:text-lg">
            <div className="flex items-center gap-2 md:gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 md:px-6 md:py-3">
              <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
              <span className="font-semibold">WhatsApp: +919211646151</span>
            </div>
            <div className="flex items-center gap-2 md:gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 md:px-6 md:py-3">
              <Clock className="h-5 w-5 md:h-6 md:w-6" />
              <span>Open: 11:45 AM - 11:45 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Order Modal */}
      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        dish={selectedDish}
      />

      {/* Locations Modal */}
      <LocationsModal isOpen={isLocationsModalOpen} onClose={() => setIsLocationsModalOpen(false)} />
    </div>
  )
}
