"use client"

import { useState } from "react"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Input } from "@/components/ui/input"
import airtelImg from "@/assets/airtel.png"

const PRICING = {
  basic: { price: 5900, label: "BASIC" },
  pro: { price: 19000, label: "PRO" },
  enterprise: { price: 65000, label: "ENTERPRISE" },
}

interface SignupModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onPaymentSuccess: (plan: string, transactionRef: string) => void
  formData?: FormData | null
}

export default function SignupModal({
  open,
  onOpenChange,
  onPaymentSuccess,
}: SignupModalProps) {
  const [selectedPlan, setSelectedPlan] =
    useState<keyof typeof PRICING>("basic")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [processing, setProcessing] = useState(false)

  const currentPlan = PRICING[selectedPlan]

  const handlePayment = async () => {
    setProcessing(true)
    // Simuler le traitement du paiement
    await new Promise((resolve) => setTimeout(resolve, 2000))
    // Générer une référence de transaction fictive
    const transactionRef = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    setProcessing(false)
    onPaymentSuccess(selectedPlan, transactionRef)
    onOpenChange(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-h-[85vh] w-[90vw] overflow-y-auto sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Finaliser votre inscription</AlertDialogTitle>
        </AlertDialogHeader>
        <div>
          <Tabs className="rounded-3xl p-0.5">
            <TabsList className="w-full">
              <TabsTrigger value="airtel-money">Airtel Money</TabsTrigger>
              <TabsTrigger value="mobicash">Mobicash</TabsTrigger>
            </TabsList>
            <TabsContent value="airtel-money" className="space-y-4">
              <img
                src={airtelImg}
                alt="Airtel Money"
                className="mx-auto h-32 w-auto"
              />
              <Tabs
                value={selectedPlan}
                onValueChange={(v) =>
                  setSelectedPlan(v as keyof typeof PRICING)
                }
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">BASIC</TabsTrigger>
                  <TabsTrigger value="pro">PRO</TabsTrigger>
                  <TabsTrigger value="enterprise">ENTERPRISE</TabsTrigger>
                </TabsList>
                <TabsContent value="basic" className="rounded-lg border p-4">
                  <p className="text-2xl font-bold">5 900 CFA</p>
                  <p className="text-sm text-muted-foreground">par mois</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    <li>• Jusqu'à 5 services/mois</li>
                    <li>• Support email</li>
                    <li>• Accès aux avis</li>
                  </ul>
                </TabsContent>
                <TabsContent value="pro" className="rounded-lg border p-4">
                  <p className="text-2xl font-bold">19 000 CFA</p>
                  <p className="text-sm text-muted-foreground">par mois</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    <li>Services illimités</li>
                    <li>Support prioritaire 24/7</li>
                    <li>Notifications push</li>
                  </ul>
                </TabsContent>
                <TabsContent
                  value="enterprise"
                  className="rounded-lg border p-4"
                >
                  <p className="text-2xl font-bold">65 000 CFA</p>
                  <p className="text-sm text-muted-foreground">par mois</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    <li>• Services illimités</li>
                    <li>• Support dédié</li>
                    <li>• API personnalisée</li>
                  </ul>
                </TabsContent>
              </Tabs>

              {/* Formulaire de souscription */}
              <div className="space-y-3 rounded-lg border p-3">
                <Input
                  id="name"
                  placeholder="Nom complet"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Numéro de téléphone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </TabsContent>
            <TabsContent value="mobicash" className="py-8">
              <p className="text-center text-muted-foreground">
                Disponible prochainement
              </p>
            </TabsContent>
          </Tabs>
        </div>
        <AlertDialogFooter className="flex flex-col gap-2 p-4 sm:flex-row">
          <AlertDialogCancel
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Annuler
          </AlertDialogCancel>
          <Button
            onClick={handlePayment}
            disabled={!name || !phone || processing}
            className="w-full sm:w-auto"
          >
            {processing
              ? "Traitement..."
              : `Payer ${currentPlan.price.toLocaleString()} CFA`}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
