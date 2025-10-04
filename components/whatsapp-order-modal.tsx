"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Plus, Minus } from "lucide-react"

interface Dish {
  id: number
  name: string
  description: string
  price: string
  image: string
  category: string
  rating: number
  prepTime: string
  serves: string
}

interface WhatsAppOrderModalProps {
  isOpen: boolean
  onClose: () => void
  dish: Dish | null
}

export function WhatsAppOrderModal({ isOpen, onClose, dish }: WhatsAppOrderModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [specialRequest, setSpecialRequest] = useState("")

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const generateWhatsAppMessage = () => {
    if (!dish) return ""

    const message = `Hello Your Dhaba, Main ek order dena chahta/chahti hoon.
Dish: ${dish.name}
Quantity: ${quantity}
Special Request: ${specialRequest ? specialRequest : ""}
Please confirm my order. Thank you!`

    return encodeURIComponent(message)
  }

  const handleSendToWhatsApp = () => {
    const whatsappNumber = "919211646151"
    const message = generateWhatsAppMessage()
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

    window.open(whatsappUrl, "_blank")
    onClose()

    // Reset form
    setQuantity(1)
    setSpecialRequest("")
  }

  if (!dish) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-green-600" />
            Order on WhatsApp
          </DialogTitle>
          <DialogDescription>Confirm your order details before sending to WhatsApp</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Dish Info */}
          <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
            <img src={dish.image || "/placeholder.svg"} alt={dish.name} className="w-16 h-16 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{dish.name}</h3>
              <p className="text-sm text-gray-600">{dish.price}</p>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Special Request */}
          <div className="space-y-2">
            <Label htmlFor="special-request">Special Request (Optional)</Label>
            <Textarea
              id="special-request"
              placeholder="e.g., Extra spicy, less oil, no onions..."
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              rows={3}
            />
          </div>

          {/* Order Summary */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-800 mb-2">Order Summary:</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>
                  {dish.name} × {quantity}
                </span>
                <span className="font-medium">{dish.price}</span>
              </div>
              {specialRequest && <div className="text-xs text-orange-600">Special: {specialRequest}</div>}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-col gap-2">
          <Button onClick={handleSendToWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white">
            <MessageCircle className="h-4 w-4 mr-2" />
            Send to WhatsApp
          </Button>
          <Button variant="outline" onClick={onClose} className="w-full bg-transparent">
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
