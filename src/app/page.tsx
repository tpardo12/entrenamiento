import Image from "next/image";
import Login from "./componets/login";

export default function Home() {
  return (
    <body className="bg-[url(https://images.unsplash.com/photo-1534289692684-c02577d5560d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] ">
      <Login></Login>
    </body>
  );
}
