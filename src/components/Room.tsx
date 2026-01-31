import React, { FC } from "react";
import { Room as RoomType } from "~/types/room";

type IRoomProps = {
  room: RoomType;
  isSelected: boolean;
  onToggle: (roomNumber: number) => void;
};

const Room: FC<IRoomProps> = ({ room, isSelected, onToggle }) => {
  const getStatusColor = () => {
    if (isSelected) return "bg-blue-500 text-white border-blue-600";
    if (!room.isAvailable) return "bg-red-500 text-white border-red-600";
    return "bg-green-500 text-white border-green-600 hover:bg-green-600";
  };

  const getStatusLabel = () => {
    if (isSelected) return "Selected";
    if (!room.isAvailable) return "Booked";
    return "Available";
  };

  return (
    <div
      onClick={() => onToggle(room.roomNumber)}
      className={`
        w-28 h-14 border-2 rounded-lg cursor-pointer
        transition-all duration-200 shadow-sm hover:shadow-md
        flex flex-col items-center justify-center
        ${getStatusColor()}
      `}
      title={`Click to toggle availability - Room ${room.roomNumber} (${getStatusLabel()})`}
    >
      <div className="text-sm font-bold">{room.roomNumber}</div>
      <div className="text-xs opacity-90">{getStatusLabel()}</div>
    </div>
  );
};

export default Room;
