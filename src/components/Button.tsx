import React, { FC } from "react";
import { twMerge } from "tailwind-merge";

type IButtonProps = React.ComponentProps<"button">;

const Button: FC<IButtonProps> = ({ ...props }) => {
  return (
    <button
      {...props}
      className={twMerge("cursor-pointer", props.className)}
    ></button>
  );
};

export default Button;
