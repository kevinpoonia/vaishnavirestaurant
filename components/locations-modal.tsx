"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, Navigation, Star } from "lucide-react"

interface LocationsModalProps {
  isOpen: boolean
  onClose: () => void
}

const locations = [
  {
    id: 1,
    name: "Vaishnavi Restaurant and Fast Food",
    address: "B-41, Sector 63A, Noida, Uttar Pradesh-201301",
    phone: "+91 9211646151",
    hours: "11:45 AM - 11:45 PM",
    rating: 5,
    reviews: 100,
    coordinates: { lat: 28.620005, lng: 77.395912 },
    isPopular: true,
  },
  {
    id: 2,
    name: "Vaishnavi Restaurant and Fast Food",
    address: "B-41, Sector 63A, Noida, Uttar Pradesh-201301",
    phone: "+91 9211646151",
    hours: "11:45 AM - 11:45 PM",
    rating: 5,
    reviews: 100,
    coordinates: { lat: 28.620005, lng: 77.395912 },
    isPopular: true,
  },
  {
    id: 3,
    name: "Vaishnavi Restaurant and Fast Food",
    address: "B-41, Sector 63A, Noida, Uttar Pradesh-201301",
    phone: "+91 9211646151",
    hours: "11:45 AM - 11:45 PM",
    rating: 5,
    reviews: 100,
    coordinates: { lat: 28.620005, lng: 77.395912 },
    isPopular: true,
  },
]

export function LocationsModal({ isOpen, onClose }: LocationsModalProps) {
  const [selectedLocation, setSelectedLocation] = useState(locations[0])

  const handleGetDirections = (location: (typeof locations)[0]) => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.coordinates.lat},${location.coordinates.lng}`
    window.open(googleMapsUrl, "_blank")
  }

  const handleCallLocation = (phone: string) => {
    window.open(`tel:${phone}`)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-full sm:max-w-6xl max-h-[90vh] overflow-hidden p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-[80vh]">
          {/* Left Side - Location Details */}
          <div className="p-4 md:p-6 overflow-y-auto bg-gradient-to-br from-orange-50 to-red-50">
            <DialogHeader className="mb-4 md:mb-6">
              <DialogTitle className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
                Our Locations
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-sm md:text-base">
                Visit any of our authentic Restaurant locations for the best Indian dining experience
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 md:space-y-4">
              {locations.map((location) => (
                <Card
                  key={location.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    selectedLocation.id === location.id
                      ? "ring-2 ring-orange-500 bg-white"
                      : "bg-white/70 hover:bg-white"
                  }`}
                  onClick={() => setSelectedLocation(location)}
                >
                  <CardHeader className="pb-2 md:pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base md:text-lg font-bold text-gray-800 flex items-center gap-2">
                          {location.name}
                          {location.isPopular && <Badge className="bg-orange-500 text-white text-xs">Popular</Badge>}
                        </CardTitle>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs md:text-sm font-semibold">{location.rating}</span>
                          <span className="text-xs md:text-sm text-gray-500">({location.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 md:space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3 w-3 md:h-4 md:w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-gray-600">{location.address}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3 md:h-4 md:w-4 text-gray-500" />
                      <p className="text-xs md:text-sm text-gray-600">{location.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 md:h-4 md:w-4 text-gray-500" />
                      <p className="text-xs md:text-sm text-gray-600">{location.hours}</p>
                    </div>
                    <div className="flex gap-2 pt-1 md:pt-2">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleGetDirections(location)
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                      >
                        <Navigation className="h-3 w-3 mr-1" />
                        Directions
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCallLocation(location.phone)
                        }}
                        className="text-xs border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                      >
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Info */}
            <div className="mt-4 md:mt-6 p-3 md:p-4 bg-white rounded-lg border border-orange-200">
              <h3 className="font-semibold text-gray-800 mb-2 text-base md:text-lg">Quick Info</h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4 text-xs md:text-sm">
                <div>
                  <span className="text-gray-500">Total Locations:</span>
                  <span className="font-semibold text-gray-800 ml-1 md:ml-2">3</span>
                </div>
                <div>
                  <span className="text-gray-500">Operating Hours:</span>
                  <span className="font-semibold text-gray-800 ml-1 md:ml-2">12 PM - 00 AM</span>
                </div>
                <div>
                  <span className="text-gray-500">Avg Rating:</span>
                  <span className="font-semibold text-gray-800 ml-1 md:ml-2">5 ⭐</span>
                </div>
                <div>
                  <span className="text-gray-500">Delivery:</span>
                  <span className="font-semibold text-green-600 ml-1 md:ml-2">Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Map */}
          <div className="relative bg-gray-100 h-full min-h-[300px] lg:min-h-0">
            <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10">
              <Badge className="bg-white text-gray-800 shadow-lg text-xs md:text-sm">📍 {selectedLocation.name}</Badge>
            </div>

            {/* Demo Google Map Embed */}
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5891!2d${selectedLocation.coordinates.lng}!3d${selectedLocation.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM0JzA0LjQiTiA3M8KwNTQnNTEuNSJF!5e0!3m2!1sen!2sin!4v1635000000000!5m2!1sen!2sin`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />

            {/* Map Controls */}
            <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4">
              <div className="bg-white rounded-lg shadow-lg p-2 md:p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-800 text-xs md:text-sm">{selectedLocation.name}</h4>
                    <p className="text-xs text-gray-600">{selectedLocation.address.split(",")[0]}</p>
                  </div>
                  <div className="flex gap-1 md:gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleGetDirections(selectedLocation)}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-2 py-1 md:px-3 md:py-1"
                    >
                      <Navigation className="h-3 w-3 mr-1" />
                      Go
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCallLocation(selectedLocation.phone)}
                      className="text-xs px-2 py-1 md:px-3 md:py-1 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                    >
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
