import React, { FC } from "react";
import Button from "./Button";
import { BookingResult } from "~/types/room";

type IControllerProps = {
  numberOfRooms: number;
  onNumberChange: (n: number) => void;
  onFindRooms: () => void;
  onBookRooms: () => void;
  onReset: () => void;
  onRandomBook: () => void;
  bookingResult: BookingResult | null;
};

const Controller: FC<IControllerProps> = ({
  numberOfRooms,
  onNumberChange,
  onFindRooms,
  onBookRooms,
  onReset,
  onRandomBook,
  bookingResult,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-50">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Number of Rooms to Book
          </label>
          <input
            type="number"
            min="1"
            max="5"
            value={numberOfRooms}
            onChange={(e) => {
              const value = Math.min(5, Math.max(1, Number(e.target.value)));
              onNumberChange(value);
            }}
            className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-lg font-semibold"
          />
        </div>

        <Button
          onClick={onFindRooms}
          className="px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
        >
          Find Optimal Rooms
        </Button>

        {bookingResult && bookingResult.selectedRooms.length > 0 && (
          <Button
            onClick={onBookRooms}
            className="px-6 py-3 bg-linear-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
          >
            Confirm Booking
          </Button>
        )}

        <Button
          onClick={onReset}
          className="px-6 py-3 bg-linear-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
        >
          Reset All
        </Button>

        <Button
          onClick={onRandomBook}
          className="px-6 py-3 bg-linear-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
        >
          Random Book
        </Button>
      </div>

      {bookingResult && (
        <div className="mt-6 p-4 bg-linear-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
          {bookingResult.selectedRooms.length > 0 ? (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">
                Booking Result
              </h3>
              <p className="text-slate-700 mb-3">{bookingResult.message}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600 mb-2">
                    Selected Rooms:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {bookingResult.selectedRooms.map((room) => (
                      <span
                        key={room.roomNumber}
                        className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-semibold"
                      >
                        {room.roomNumber}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm font-semibold text-slate-600 mb-2">
                    Travel Time Analysis:
                  </p>
                  <div className="space-y-1 text-sm">
                    <p className="text-slate-700">
                      <span className="font-semibold">Vertical:</span>{" "}
                      {bookingResult.verticalTime} minutes
                    </p>
                    <p className="text-slate-700">
                      <span className="font-semibold">Horizontal:</span>{" "}
                      {bookingResult.horizontalTime} minutes
                    </p>
                    <p className="text-slate-900 font-bold text-lg border-t pt-2 mt-2">
                      Total: {bookingResult.totalTravelTime} minutes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-red-600 font-semibold">
              {bookingResult.message}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Controller;
