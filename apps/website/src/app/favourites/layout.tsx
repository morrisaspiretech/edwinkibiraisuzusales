import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Vehicles | Edwin Kibirai Isuzu Sales",
  robots: {
    index: false,
    follow: false,
  },
};

export default function FavouritesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
