"use client";

import { useState } from "react";
import Controller from "~/components/Controller";
import Floor from "~/components/Floor";
import Lift from "~/components/Lift";
import {
  initializeRooms,
  findOptimalRooms,
  toggleRoomAvailability,
  bookRooms,
  resetAllRooms,
} from "~/lib/roomManager";
import { Room, BookingResult } from "~/types/room";

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>(() => initializeRooms());
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(
    null,
  );
  const [numberOfRoomsToBook, setNumberOfRoomsToBook] = useState<number>(4);

  // Group rooms by floor for rendering
  const roomsByFloor = rooms.reduce(
    (acc, room) => {
      if (!acc[room.floor]) {
        acc[room.floor] = [];
      }
      acc[room.floor].push(room);
      return acc;
    },
    {} as Record<number, Room[]>,
  );

  const floors = Object.keys(roomsByFloor)
    .map(Number)
    .sort((a, b) => b - a); // Reverse order for display (top floor first)

  const handleFindOptimalRooms = () => {
    const result = findOptimalRooms(rooms, numberOfRoomsToBook);
    setBookingResult(result);
  };

  const handleBookRooms = () => {
    if (bookingResult && bookingResult.selectedRooms.length > 0) {
      const updatedRooms = bookRooms(rooms, bookingResult.selectedRooms);
      setRooms(updatedRooms);
      setBookingResult(null);
    }
  };

  const handleToggleRoom = (roomNumber: number) => {
    const updatedRooms = toggleRoomAvailability(rooms, roomNumber);
    setRooms(updatedRooms);
    setBookingResult(null); // Clear booking result when manual toggle
  };

  const handleReset = () => {
    const updatedRooms = resetAllRooms(rooms);
    setRooms(updatedRooms);
    setBookingResult(null);
  };

  const handleRandomBook = () => {
    const availableRooms = rooms.filter((room) => room.isAvailable);
    
    if (availableRooms.length === 0) {
      setBookingResult({
        selectedRooms: [],
        totalTravelTime: 0,
        verticalTime: 0,
        horizontalTime: 0,
        message: "No available rooms to book randomly",
      });
      return;
    }

    // Randomly select 1-5 rooms (or fewer if not enough available)
    const maxToBook = Math.min(5, availableRooms.length);
    const numToBook = Math.floor(Math.random() * maxToBook) + 1;
    
    // Shuffle and take random rooms
    const shuffled = [...availableRooms].sort(() => Math.random() - 0.5);
    const randomRooms = shuffled.slice(0, numToBook);
    
    // Book them immediately
    const updatedRooms = bookRooms(rooms, randomRooms);
    setRooms(updatedRooms);
    setBookingResult(null);
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-200 p-8">
      <div className="max-w-340 mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Hotel Room Reservation System
        </h1>
        <p className="text-center text-slate-600 mb-8">
          Book up to 5 rooms with optimal travel time
        </p>

        <Controller
          numberOfRooms={numberOfRoomsToBook}
          onNumberChange={(n) =>
            setNumberOfRoomsToBook(Math.min(5, Math.max(1, n)))
          }
          onFindRooms={handleFindOptimalRooms}
          onBookRooms={handleBookRooms}
          onReset={handleReset}
          onRandomBook={handleRandomBook}
          bookingResult={bookingResult}
        />

        <div className="mt-8 space-y-3 overflow-auto">
          {floors.map((floorNumber) => {
            const floorRooms = roomsByFloor[floorNumber];
            return (
              <div key={floorNumber} className="flex gap-3 items-center">
                <Lift floor={floorNumber} />
                <Floor
                  floor={floorNumber}
                  rooms={floorRooms}
                  selectedRooms={bookingResult?.selectedRooms || []}
                  onToggleRoom={handleToggleRoom}
                />
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
