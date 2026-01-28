"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CartPage() {
  return (
    <div className="max-w-xl mx-auto">
      <Card className="smooth-colors">
        <CardHeader>
          <CardTitle>Your Cart</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Cart is managed from the Medicine Store tab on the home page for this demo.
          </p>
          <Link href="/">
            <Button className="w-full">Browse medicines</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
