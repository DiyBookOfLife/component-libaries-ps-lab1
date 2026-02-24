import type { ProductDisplayProps } from "../../types/index";

export default function ProductDisplay(props: ProductDisplayProps) {
  return (
    <div className="flex flex-col text-sm text-gray-500 w-64 mx-auto mb-6">
      <h3>Product: {props.product.name}</h3>
      {/* show description only if enabled AND product is in stock */}
      {props.showDescription && props.product.inStock && (
        <p>About Product: {props.product.description}</p>
      )}

      {props.showStockStatus && (
        <p>In Stock: {props.product.inStock ? "Yes" : "No"}</p>
      )}

      <p>Price: ${props.product.price}</p>
      {/* display product image if provided */}
      {props.product.imageUrl && (
        <img src={props.product.imageUrl} alt={props.product.name} />
      )}

      {props.onAddToCart && (
        <button
          // trigger add to cart callback if supplied
          onClick={() => props.onAddToCart?.(props.product.id)}
          className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add to Cart
        </button>
      )}

      {props.children}
    </div>
  );
}

// export interface Product {
//   id: string;
//   name: string;
//   price: number;
//   description: string;
//   imageUrl?: string;
//   inStock: boolean;
// }

// export interface ProductDisplayProps {
//   product: Product;
//   showDescription?: boolean;
//   showStockStatus?: boolean;
//   onAddToCart?: (productId: string) => void;
//   children?: React.ReactNode;
// }

//if instock: img, descipt,
