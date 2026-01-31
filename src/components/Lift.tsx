import React, { FC } from "react";

type ILiftProps = {
  floor: number;
};

const Lift: FC<ILiftProps> = ({ floor }) => {
  return (
    <div className="w-20 shrink-0 h-14 bg-linear-to-b from-slate-700 to-slate-800 text-white rounded-lg flex items-center justify-center font-bold shadow-md">
      <div className="text-center">
        <div className="text-xs opacity-75">Floor</div>
        <div className="text-lg">{floor}</div>
      </div>
    </div>
  );
};

export default Lift;
