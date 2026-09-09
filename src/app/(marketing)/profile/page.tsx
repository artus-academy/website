import { Metadata } from "next";
import ProfileContent from "@/components/profile/ProfileContent";

export const metadata: Metadata = {
  title: "Profile & Quick Links",
  description:
    "Official quick links for ArtUs Academy. Access interactive code examples, web development, digital marketing, and video editing courses, plus social media channels.",
  openGraph: {
    title: "ArtUs Academy - Quick Links & Profile",
    description:
      "Explore interactive React code examples, professional courses, and social links.",
    url: "https://artusacademy.com/profile",
  },
};

export default function ProfilePage() {
  return <ProfileContent />;
}
