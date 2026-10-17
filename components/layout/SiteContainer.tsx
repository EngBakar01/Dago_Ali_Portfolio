
import type { ReactNode } from "react";

type SiteContainerProps = {
  children: ReactNode;
};

export default function SiteContainer({
  children,
}: SiteContainerProps) {
  return (
    <div className="mx-auto w-full max-w-[1010px] px-6">
      {children}
    </div>
  );
}
