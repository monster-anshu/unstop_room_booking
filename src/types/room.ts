export interface Room {
  floor: number;
  roomNumber: number;
  isAvailable: boolean;
  position: number; // position on the floor (1-10 for floors 1-9, 1-7 for floor 10)
}

export interface BookingResult {
  selectedRooms: Room[];
  totalTravelTime: number;
  verticalTime: number;
  horizontalTime: number;
  message: string;
}

export interface TravelTimeCalculation {
  fromRoom: Room;
  toRoom: Room;
  verticalTime: number;
  horizontalTime: number;
  totalTime: number;
}
