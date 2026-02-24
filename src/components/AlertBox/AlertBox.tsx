import type { AlertBoxProps } from "../../types";

export default function AlertBox(props: AlertBoxProps) {
  const alertStyles = {
    success: "bg-green-100 border-green-500 text-green-700",
    error: "bg-red-100 border-red-500 text-red-700",
    warning: "bg-yellow-100 border-yellow-500 text-yellow-700",
    info: "bg-blue-100 border-blue-500 text-blue-700",
  };

  const defaultMessages = {
    success: "Success!",
    error: "Something went wrong.",
    warning: "Warning!",
    info: "For your information.",
  };
  // render alert layout with dynamic styles based on alert type
  return (
    <div className={`p-4 border-3 w-100 mx-auto ${alertStyles[props.type]}`}>
      {/* alert header */}
      <div className="flex justify-between items-center">
        {/* fallback to default message if no message prop provided */}
        <p>{props.message ?? defaultMessages[props.type]}</p>
        {/* render close button only if handler exists */}
        {props.onClose && (
          <button
            onClick={props.onClose}
            className="ml-4 text-gray-500 hover:text-gray-700"
          >
            x
          </button>
        )}
      </div>
      {props.children}
    </div>
  );
}

// export type AlertType = "success" | "error" | "warning" | "info";

// export interface AlertBoxProps {
//   type: AlertType;
//   message: string;
//   onClose?: () => void;
//   children?: React.ReactNode;
// }
