import Image from "next/image";
import { ChangeEventHandler, FC, useState } from "react";

// Define types for props
interface PasswordFieldProps {
  name: string;
  placeholder: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  theme: "light" | "dark"; // Assuming only these two themes for the toggle
}

const PasswordField: FC<PasswordFieldProps> = ({
  name,
  placeholder,
  value,
  onChange,
  theme,
}) => {
  const [visible, setVisible] = useState(false);
  const type = visible ? "text" : "password";

  return (
    <div className="flex justify-between w-full border rounded">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full p-2"
      />

      <Image
        onClick={() => setVisible(!visible)}
        className="mr-2 cursor-pointer"
        src={
          visible
            ? theme === "light"
              ? "/assets/icons/eye_fill.svg"
              : "/assets/icons/eye_fill_white.svg"
            : theme === "light"
            ? "/assets/icons/eye_slash_fill.svg"
            : "/assets/icons/eye_slash_fill_white.svg"
        }
        alt="eye"
        width={18}
        height={12}
      />
    </div>
  );
};

export default PasswordField;
