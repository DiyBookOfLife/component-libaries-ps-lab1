import AlertBox from "./components/AlertBox/AlertBox";
import { useState } from "react";
import UserProfile from "./components/UserProfileCard/UserProfileCard";
import img from "../public/user.jpg";
import ProductDisplay from "./components/ProductDisplay/ProductDisplay";
import shoes from "../public/sneakers.avif";

// export type AlertType = "success" | "error" | "warning" | "info";

// export interface AlertBoxProps {
//   type: AlertType;
//   message: string;
//   onClose?: () => void;
//   children?: React.ReactNode;
// }

function App() {
  const [showAlert, setShowAlert] = useState(true);
  const [alertType, setAlertType] = useState<
    "success" | "error" | "warning" | "info"
  >("warning");

  const userInfo = {
    id: "user-1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Software Engineer",
    avatarUrl: img,
  };

  const prodInfo = {
    id: "Nike Air Force One",
    name: "Sneakers",
    price: 50,
    description: "A pair of Nike Air Force One sneakers in pastel colors",
    imageUrl: shoes,
    inStock: true,
  };

  return (
    <>
      <h1 className="p-4 font-medium text-5xl text-center text-gray-400">
        E-Commerce Store
      </h1>
      {/* conditionally render AlertBox when showAlert state is true */}
      {showAlert && (
        <AlertBox
          type={alertType}
          onClose={() => setShowAlert(false)}
          message={undefined}
        >
          <p>Testing children</p>
        </AlertBox>
      )}
      {/* passing props from parent (App) component to child (UserProfileCard)  */}
      <UserProfile
        user={userInfo}
        key={userInfo.id}
        showEmail={true}
        showRole={true}
        onEdit={(id) => alert(`Editing ${id}`)}
      />
      {/* passing props from parent (App) component to child (ProductDisplay)  */}
      <ProductDisplay
        product={prodInfo}
        key={prodInfo.id}
        showDescription={true}
        showStockStatus={true}
        onAddToCart={(id) => {
          alert(`Product: ${id} added to your add!`);
          setAlertType("success");
          setShowAlert(true);
        }}
      >
        <p className="text-xs text-gray-400 text-center">
          Free shipping available
        </p>
      </ProductDisplay>
    </>
  );
}

export default App;
