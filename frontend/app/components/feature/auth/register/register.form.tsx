import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Separator } from "~/components/ui/separator";
import SocialLogin from "../social-login";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterSchema,
} from "~/lib/validation/auth/register.schema";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { cn } from "~/lib/utils";
import { Alert, AlertDescription } from "~/components/ui/alert";
import { authSerivce } from "~/services/auth/auth.service";
import { getFirstErrorMessage } from "~/common/helpers/get-err-mess.api";
import type { ApiResponseError } from "~/types/global/api.response";
import { toast } from "sonner";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });

  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");

  // Hàm đánh giá độ mạnh mật khẩu
  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, label: "", color: "bg-gray-200" };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

    const colors = [
      "bg-gray-200",
      "bg-red-500",
      "bg-orange-500",
      "bg-yellow-500",
      "bg-green-500",
      "bg-emerald-600",
    ];
    const labels = ["", "Rất yếu", "Yếu", "Trung bình", "Mạnh", "Rất mạnh"];

    return {
      strength,
      label: labels[strength],
      color: colors[strength],
      percentage: (strength / 5) * 100,
    };
  };

  const passwordStrength = getPasswordStrength(passwordValue);

  const onSubmit = async (data: RegisterSchema) => {
    try {
      setServerError("");

      // Gọi API đăng ký
      const response = await authSerivce.register(data);

      if (response.success) {
        toast.success("Đăng ký thành công!");
        reset();
        setSubmitted(false);
        navigate("/login");
      } else {
        const errMess = getFirstErrorMessage(response as ApiResponseError);
        setServerError(errMess || "Có lỗi xảy ra khi đăng ký");
      }
    } catch (error) {
      setServerError("Kết nối server thất bại");
    }
  };

  // Helper function để chỉ hiển thị lỗi sau khi submit
  const shouldShowError = (field: keyof RegisterSchema) => {
    return submitted && errors[field];
  };

  // Xử lý form submission với validation
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true); // Set submitted thành true khi nhấn submit

    // Trigger form submission với react-hook-form
    handleSubmit(onSubmit)(e);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="h-8 w-8"
              title="Quay về trang chủ"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </div>
          <h1 className="text-2xl font-bold text-center">Đăng ký</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Tạo tài khoản mới để bắt đầu hành trình của bạn 🚀
          </p>
        </CardHeader>

        <CardContent>
          {/* Hiển thị lỗi server */}
          {serverError && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          {/* Hiển thị lỗi validation tổng thể */}
          {submitted && Object.keys(errors).length > 0 && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Vui lòng kiểm tra lại thông tin đã nhập
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {/* Họ và tên / Tên đăng nhập */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Họ và tên</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Nguyễn Văn A"
                  {...register("fullName")}
                  className={cn(
                    shouldShowError("fullName") &&
                      "border-destructive focus-visible:ring-destructive",
                  )}
                />
                {shouldShowError("fullName") && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.fullName?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="username"
                  {...register("username")}
                  className={cn(
                    shouldShowError("username") &&
                      "border-destructive focus-visible:ring-destructive",
                  )}
                />
                {shouldShowError("username") && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.username?.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                {...register("email")}
                className={cn(
                  shouldShowError("email") &&
                    "border-destructive focus-visible:ring-destructive",
                )}
              />
              {shouldShowError("email") && (
                <p className="text-sm text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.email?.message}
                </p>
              )}
            </div>

            {/* Mật khẩu / Xác nhận mật khẩu */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className={cn(
                      "pr-10",
                      shouldShowError("password") &&
                        "border-destructive focus-visible:ring-destructive",
                    )}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {shouldShowError("password") && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.password?.message}
                  </p>
                )}

                {/* Password Strength Indicator */}
                {passwordValue && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Độ mạnh mật khẩu:</span>
                      <span
                        className={cn(
                          "font-medium",
                          passwordStrength.strength <= 2 && "text-destructive",
                          passwordStrength.strength === 3 && "text-yellow-600",
                          passwordStrength.strength >= 4 && "text-emerald-600",
                        )}
                      >
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={cn(
                          "h-2 rounded-full transition-all",
                          passwordStrength.color,
                        )}
                        style={{ width: `${passwordStrength.percentage}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("confirmPassword")}
                    className={cn(
                      "pr-10",
                      shouldShowError("confirmPassword") &&
                        "border-destructive focus-visible:ring-destructive",
                    )}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {shouldShowError("confirmPassword") && (
                  <p className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.confirmPassword?.message}
                  </p>
                )}

                {/* Password Match Indicator */}
                {confirmPasswordValue &&
                  !errors.confirmPassword &&
                  confirmPasswordValue === passwordValue && (
                    <p className="text-sm text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Mật khẩu khớp
                    </p>
                  )}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2" />
                  Đang xử lý...
                </>
              ) : (
                "Đăng ký"
              )}
            </Button>
          </form>

          <div className="relative my-6">
            <Separator />
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-2 text-xs text-muted-foreground">
              hoặc
            </span>
          </div>

          <SocialLogin />
        </CardContent>

        <CardFooter className="text-sm text-center flex justify-center">
          Đã có tài khoản?{" "}
          <Link to="/login" className="text-primary hover:underline ml-1">
            Đăng nhập
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Register;
