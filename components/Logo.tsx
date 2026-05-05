import Image from "next/image";

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.jpg"
      alt="One Dish Meal Co. - Bowls · Salads · Rolls"
      width={200}
      height={200}
      className={`${className} rounded-full object-cover`}
      priority
    />
  );
}
