import React, { FC } from "react";
import Room from "./Room";
import { Room as RoomType } from "~/types/room";

type IFloorProps = {
  floor: number;
  rooms: RoomType[];
  selectedRooms: RoomType[];
  onToggleRoom: (roomNumber: number) => void;
};

const Floor: FC<IFloorProps> = ({ rooms, selectedRooms, onToggleRoom }) => {
  const selectedRoomNumbers = new Set(selectedRooms.map((r) => r.roomNumber));

  return (
    <div className="flex gap-2 items-center bg-white p-3 rounded-xl shadow-sm">
      {rooms
        .sort((a, b) => a.position - b.position)
        .map((room) => {
          return (
            <Room
              key={room.roomNumber}
              room={room}
              isSelected={selectedRoomNumbers.has(room.roomNumber)}
              onToggle={onToggleRoom}
            />
          );
        })}
    </div>
  );
};

export default Floor;
