import { Frame } from "@/look/frame";
import { HomeShout } from "@/look/home";

// Unlisted: homepage option for Gautham and Rahul to choose from.
export const metadata = { title: "Look 8 | Shipping with AI", robots: { index: false, follow: false } };

export default function Page() {
  return <Frame look="shout"><HomeShout /></Frame>;
}
