'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { reservationHistory } from "@/lib/data"
import { useAuth } from "@/contexts/auth-context";
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  const { user } = useAuth();
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  if (!user) {
    return null; 
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-6 space-y-0">
          <Avatar className="h-20 w-20 border-2 border-primary">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} data-ai-hint={userAvatar.imageHint} />}
            <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-3xl">{user.name}</CardTitle>
            <CardDescription className="text-base">{user.email}</CardDescription>
          </div>
          <Button>Edit Profile</Button>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reservation History</CardTitle>
          <CardDescription>A record of your past parking sessions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Spot</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservationHistory.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell className="font-medium">{format(reservation.startTime, "MMM d, yyyy")}</TableCell>
                    <TableCell>{reservation.zoneName}</TableCell>
                    <TableCell>{reservation.spotId}</TableCell>
                    <TableCell>{format(reservation.startTime, "p")} - {format(reservation.endTime, "p")}</TableCell>
                    <TableCell className="text-right">₹{reservation.cost.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
