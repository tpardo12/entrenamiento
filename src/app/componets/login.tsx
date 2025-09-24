"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { uservalidations } from "@/validations/uservalidations";
import router from "next/router";

type UserData = z.infer<typeof uservalidations>;

interface Props {
  onsubmit?: (data: UserData) => void;
}

export default function Login({ onsubmit }: Props) {
  const { register, handleSubmit } = useForm<UserData>({
    resolver: zodResolver(uservalidations),
  });

  const handleFormSubmit = (data: UserData) => {
    if (onsubmit) {
      onsubmit(data);
    }
    router.push("/pepe");
  };

  return (
    <div className="flex flex-col  w-[400px] h-[250px]   bg-white mx-auto mt-40">
      <form className=" mx-5 mt-5" onSubmit={handleSubmit(handleFormSubmit)}>
        <h5 className="text-2xl text-gray-500">Log in</h5>
        <div className="flex flex-col mt-2">
          <label className="text-gray-500" htmlFor="email">
            Email
          </label>
          <input
            className="border border-gray-300"
            {...register("email")}
            type="text"
            id="email"
          />
        </div>
        <div className="flex flex-col  mt-2">
          <label className=" text-gray-500" htmlFor="password">
            Password
          </label>
          <input
            className="border border-gray-300"
            {...register("password")}
            type="password"
            id="password"
          />
        </div>
        <button className="mt-3 w-50 h-10 text-white bg-blue-400" type="submit">
          Log in
        </button>
      </form>
    </div>
  );
}
