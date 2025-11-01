import { useForm } from "react-hook-form";
import type { LoginValidateType } from "./login.validate";
import { Input } from "../../components/input/input";
import { Button } from "../../components/button/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginValidate } from "./login.validate";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/auth.context";
import { useEffect } from "react";
export const LoginPage = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValidateType>({
    resolver: zodResolver(loginValidate),
  });

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [user]);

  const onSubmit = (data: LoginValidateType) => {
    const isLogedIn = login(data.username, data.password);
    if (isLogedIn) {
      navigate("/dashboard", { replace: true });
      toast.success("Login successful");
    } else {
      toast.error("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-1/3 flex flex-col gap-2 items-center justify-center bg-white p-10 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold">Welcome Back</h1>
        <p className="text-sm text-gray-500">
          Login to your account to continue
        </p>
        <div className="w-full mt-10 mb-4">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <Input
              label={errors.username ? errors.username.message : "Email"}
              {...register("username")}
              variant={errors.username ? "danger" : "primary"}
              size="md"
              placeholder="example@gmail.com"
            />
            <Input
              label={errors.password ? errors.password.message : "Password"}
              {...register("password")}
              variant={errors.password ? "danger" : "primary"}
              type="password"
              size="md"
              placeholder="********"
            />
            <Button
              variant="primary"
              size="md"
              type="submit"
              className="w-full mt-4"
            >
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
