"use client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-4">Login</h1>
      <form
        className="flex flex-col gap-4 w-64"
        onSubmit={(e) => {
          e.preventDefault();      
          router.push("/products"); 
        }}
      >
        <input type="email" placeholder="Email" className="p-2 border rounded" />
        <input type="password" placeholder="Password" className="p-2 border rounded" />
        <button type="submit" className="bg-gray-600 text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}
