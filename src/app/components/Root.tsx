import { Outlet, ScrollRestoration } from "react-router";
import "../../styles/fonts.css";

export default function Root() {
  return (
    <div className="font-['Noto_Sans_JP',_sans-serif] bg-white text-[#374049] selection:bg-[#EDECE7] min-h-screen">
      <Outlet />
      <ScrollRestoration />
    </div>
  );
}
