import { ProductStatus } from "@/types";
import clsx from "clsx";

export default function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={clsx(
        "badge",
        status === "active" &&
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
        status === "out-of-stock" &&
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
        status === "archived" &&
          "bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
      )}
    >
      {status.replace("-", " ")}
    </span>
  );
}
