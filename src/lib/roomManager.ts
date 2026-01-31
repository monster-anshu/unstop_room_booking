import { Room, BookingResult, TravelTimeCalculation } from "~/types/room";

/**
 * Initialize all 97 rooms in the hotel
 * Floors 1-9: 10 rooms each (101-110, 201-210, etc.)
 * Floor 10: 7 rooms (1001-1007)
 */
export function initializeRooms(): Room[] {
  const rooms: Room[] = [];

  // Floors 1-9: 10 rooms each
  for (let floor = 1; floor <= 9; floor++) {
    for (let position = 1; position <= 10; position++) {
      rooms.push({
        floor,
        roomNumber: floor * 100 + position,
        isAvailable: true,
        position,
      });
    }
  }

  // Floor 10: 7 rooms (1001-1007)
  for (let position = 1; position <= 7; position++) {
    rooms.push({
      floor: 10,
      roomNumber: 1000 + position,
      isAvailable: true,
      position,
    });
  }

  return rooms;
}

/**
 * Calculate travel time between two rooms
 * Vertical: 2 minutes per floor
 * Horizontal: 1 minute per room
 */
export function calculateTravelTime(
  room1: Room,
  room2: Room,
): TravelTimeCalculation {
  const verticalTime = Math.abs(room1.floor - room2.floor) * 2;
  const horizontalTime = Math.abs(room1.position - room2.position) * 1;
  const totalTime = verticalTime + horizontalTime;

  return {
    fromRoom: room1,
    toRoom: room2,
    verticalTime,
    horizontalTime,
    totalTime,
  };
}

/**
 * Calculate total travel time for a set of rooms (from first to last)
 */
function calculateTotalTravelTime(rooms: Room[]): {
  total: number;
  vertical: number;
  horizontal: number;
} {
  if (rooms.length === 0) {
    return { total: 0, vertical: 0, horizontal: 0 };
  }

  if (rooms.length === 1) {
    return { total: 0, vertical: 0, horizontal: 0 };
  }

  // Calculate time from first room to last room
  const firstRoom = rooms[0];
  const lastRoom = rooms[rooms.length - 1];
  const travelTime = calculateTravelTime(firstRoom, lastRoom);

  return {
    total: travelTime.totalTime,
    vertical: travelTime.verticalTime,
    horizontal: travelTime.horizontalTime,
  };
}

/**
 * Generate all combinations of N items from an array
 */
function getCombinations<T>(array: T[], size: number): T[][] {
  if (size === 0) return [[]];
  if (array.length === 0) return [];

  const [first, ...rest] = array;

  // Combinations that include the first element
  const withFirst = getCombinations(rest, size - 1).map((combo) => [
    first,
    ...combo,
  ]);

  // Combinations that don't include the first element
  const withoutFirst = getCombinations(rest, size);

  return [...withFirst, ...withoutFirst];
}

/**
 * Find optimal room assignment based on minimizing travel time
 * Priority:
 * 1. Same floor first
 * 2. Minimize total travel time
 */
export function findOptimalRooms(
  allRooms: Room[],
  numberOfRooms: number,
): BookingResult {
  // Get all available rooms
  const availableRooms = allRooms.filter((room) => room.isAvailable);

  // Check if we have enough rooms
  if (availableRooms.length < numberOfRooms) {
    return {
      selectedRooms: [],
      totalTravelTime: 0,
      verticalTime: 0,
      horizontalTime: 0,
      message: `Not enough rooms available. Requested: ${numberOfRooms}, Available: ${availableRooms.length}`,
    };
  }

  // Special case: only 1 room needed
  if (numberOfRooms === 1) {
    return {
      selectedRooms: [availableRooms[0]],
      totalTravelTime: 0,
      verticalTime: 0,
      horizontalTime: 0,
      message: "Booked 1 room (no travel needed)",
    };
  }

  // Group available rooms by floor
  const roomsByFloor = new Map<number, Room[]>();
  availableRooms.forEach((room) => {
    if (!roomsByFloor.has(room.floor)) {
      roomsByFloor.set(room.floor, []);
    }
    roomsByFloor.get(room.floor)!.push(room);
  });

  // Try to find rooms on the same floor first
  for (const [floor, rooms] of roomsByFloor.entries()) {
    if (rooms.length >= numberOfRooms) {
      // Sort rooms by position
      const sortedRooms = [...rooms].sort((a, b) => a.position - b.position);

      // Find the combination with minimum travel time on this floor
      const combinations = getCombinations(sortedRooms, numberOfRooms);
      let bestCombo = combinations[0];
      let minTime = calculateTotalTravelTime(bestCombo).total;

      for (const combo of combinations) {
        const sortedCombo = combo.sort((a, b) => a.position - b.position);
        const time = calculateTotalTravelTime(sortedCombo).total;
        if (time < minTime) {
          minTime = time;
          bestCombo = sortedCombo;
        }
      }

      const travelTime = calculateTotalTravelTime(bestCombo);
      return {
        selectedRooms: bestCombo,
        totalTravelTime: travelTime.total,
        verticalTime: travelTime.vertical,
        horizontalTime: travelTime.horizontal,
        message: `Found ${numberOfRooms} rooms on Floor ${floor}`,
      };
    }
  }

  // If no single floor has enough rooms, find optimal combination across floors
  const allCombinations = getCombinations(availableRooms, numberOfRooms);

  let bestCombination: Room[] = allCombinations[0];
  let minTravelTime = Infinity;

  for (const combination of allCombinations) {
    // Sort rooms by floor first, then by position
    const sortedCombo = combination.sort((a, b) => {
      if (a.floor !== b.floor) {
        return a.floor - b.floor;
      }
      return a.position - b.position;
    });

    const travelTime = calculateTotalTravelTime(sortedCombo);

    if (travelTime.total < minTravelTime) {
      minTravelTime = travelTime.total;
      bestCombination = sortedCombo;
    }
  }

  const travelTime = calculateTotalTravelTime(bestCombination);
  const floors = new Set(bestCombination.map((r) => r.floor));

  return {
    selectedRooms: bestCombination,
    totalTravelTime: travelTime.total,
    verticalTime: travelTime.vertical,
    horizontalTime: travelTime.horizontal,
    message: `Found ${numberOfRooms} rooms across ${floors.size} floor(s)`,
  };
}

/**
 * Toggle room availability
 */
export function toggleRoomAvailability(
  rooms: Room[],
  roomNumber: number,
): Room[] {
  return rooms.map((room) =>
    room.roomNumber === roomNumber
      ? { ...room, isAvailable: !room.isAvailable }
      : room,
  );
}

/**
 * Book selected rooms (mark as unavailable)
 */
export function bookRooms(rooms: Room[], roomsToBook: Room[]): Room[] {
  const roomNumbersToBook = new Set(roomsToBook.map((r) => r.roomNumber));
  return rooms.map((room) =>
    roomNumbersToBook.has(room.roomNumber)
      ? { ...room, isAvailable: false }
      : room,
  );
}

/**
 * Reset all rooms to available
 */
export function resetAllRooms(rooms: Room[]): Room[] {
  return rooms.map((room) => ({ ...room, isAvailable: true }));
}
