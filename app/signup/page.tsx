"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ✅ Lucide icons
import { User, Mail, Phone, Lock, Book, Eye, EyeOff} from "lucide-react";



// ✅ Define a proper type for errors
type ErrorType = {
  full_name?: string[];
  registration_number?: string[];
  email?: string[];
  faculty_department?: string[];
  phone_number?: string[];
  password?: string[];
  non_field_errors?: string[];
  detail?: string; // ✅ ADD THIS
  action?: string; // ✅ ADD THIS
};

export default function SignPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<ErrorType>({}); // typed errors
 const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const validatePassword = (value: string) => {
  const errs: string[] = [];

  if (value.length < 8) errs.push("At least 8 characters");
  if (!/[A-Z]/.test(value)) errs.push("One uppercase letter required");
  if (!/[0-9]/.test(value)) errs.push("One number required");
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value))
    errs.push("One special character required");

  return errs;
};

  return (
    <section className="min-h-screen flex bg-[#F9F9F9] relative overflow-auto items-center justify-center px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <Image
          src="/background-pattern.png"
          alt="Background pattern"
          fill
          className="object-cover"
        />
      </div>

      {/* Form Card */}
      <div className="w-full flex items-center justify-center z-10 py-8">
        <div className="relative w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
          
          {/* Top Header with Logo */}
          <div className="bg-brand py-2 px-6 flex flex-col items-center">
            <Image
              src="/logo.png"
              alt="Egerton Logo"
              width={80}
              height={80}
              className="mb-2"
            />
            <h1 className="text-2xl font-semibold text-white text-center">
              Student Details
            </h1>
          </div>

          {/* Form Body */}
          <div className="p-8 space-y-6">
            {success ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg text-center">
                <h2 className="text-lg font-semibold">Registration Successful!</h2>
                <p className="mt-2">Your account has been created successfully.</p>
                <p className="mt-1 text-sm">Redirecting to login page...</p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setLoading(true);
                  setErrors({}); // reset previous errors

                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  const data = {
                    full_name: formData.get("full_name"),
                    registration_number: formData.get("registration_number"),
                    email: formData.get("email"),
                    faculty_department: formData.get("faculty_department"),
                    phone_number: formData.get("phone_number"),
                    password: password,
                  };

                  try {
                    const res = await fetch(
                      "https://egerconnectbackend.onrender.com/api/auth/register/",
                      {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(data),
                      }
                    );
                    const result = await res.json();
                    if (res.ok) {
                      setSuccess(true);
                      setTimeout(() => router.push("/login"), 3000);
                    } else {
                        if (result.detail) {
                          setErrors({
                            detail: result.detail,
                            action: result.action,
                          });
                        } else {
                          setErrors(result);
                        }
                      }
                  } catch (err) {
                    console.error(err);
                    setErrors({ non_field_errors: ["Something went wrong!"] });
                  } finally {
                    setLoading(false);
                  }
                }}
              >
                {/* Full Name */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                      type="text"
                      name="full_name"
                      placeholder="John Doe"
                      className={`border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                        errors.full_name ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.full_name && (
                    <p className="text-red-500 text-sm mt-1">{errors.full_name[0]}</p>
                  )}
                </div>

                {/* Registration No */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Registration No
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Book className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                      type="text"
                      name="registration_number"
                      placeholder="S17/07984/22"
                      className={`border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                        errors.registration_number ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.registration_number && (
                    <p className="text-red-500 text-sm mt-1">{errors.registration_number[0]}</p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Student Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder=" JohnDoe.0798422@student.egerton.ac.ke"
                      className={`border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
                  )}
                </div>

                {/* Faculty / Dept */}
                  <div className="flex flex-col relative">
                    <label className="text-sm font-medium text-gray-700 mb-1">
                      Faculty
                    </label>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Book className="w-5 h-5 text-green-500" />
                      </div>

                      <select
                        name="faculty_department"
                        defaultValue=""
                        className={`border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                          errors.faculty_department ? "border-red-500" : "border-gray-300"
                        }`}
                      >
                        <option value="" disabled>
                          Select Faculty
                        </option>

                        <option value="SCIENCE">Faculty of Science</option>
                        <option value="ENGINEERING">Faculty of Engineering</option>
                        <option value="BUSINESS">Faculty of Business & Economics</option>
                        <option value="EDUCATION">Faculty of Education & Community Studies</option>
                        <option value="ARTS">Faculty of Arts & Social Sciences</option>
                        <option value="AGRICULTURE">Faculty of Agriculture</option>
                        <option value="VET">Faculty of Veterinary Medicine & Surgery</option>
                        <option value="ENVIRONMENT">Faculty of Environment & Resources Development</option>
                      </select>
                    </div>

                    {errors.faculty_department && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.faculty_department[0]}
                      </p>
                    )}
                  </div>

                {/* Phone */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Phone No
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                      type="tel"
                      name="phone_number"
                      placeholder="0718154635"
                      className={`border rounded-lg pl-10 pr-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                        errors.phone_number ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.phone_number && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone_number[0]}</p>
                  )}
                </div>

                {/* Password */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={password}
                        onChange={(e) => {
                          const value = e.target.value;
                          setPassword(value);

                          const validationErrors = validatePassword(value);

                          setErrors((prev) => ({
                            ...prev,
                            password:
                              validationErrors.length > 0
                                ? validationErrors
                                : confirmPassword && value !== confirmPassword
                                ? ["Passwords do not match"]
                                : undefined,
                          }));
                        }}
                        placeholder="Enter password"
                        className={`border rounded-lg pl-10 pr-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                          errors.password ? "border-red-500" : "border-gray-300"
                        }`}
                     />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-2 flex items-center text-gray-800"
                    >
                      {showPassword ? (
                        <Eye className="w-5 h-5" />
                      ) : (
                        <EyeOff className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>
                  )}
                  <div className="text-xs mt-1 space-y-1">
                  <p className={password.length >= 8 ? "text-green-500" : "text-gray-400"}>
                    • At least 8 characters
                  </p>
                  <p className={/[A-Z]/.test(password) ? "text-green-500" : "text-gray-400"}>
                    • One uppercase letter
                  </p>
                  <p className={/[0-9]/.test(password) ? "text-green-500" : "text-gray-400"}>
                    • One number
                  </p>
                  <p className={/[!@#$%^&*(),.?":{}|<>]/.test(password) ? "text-green-500" : "text-gray-400"}>
                    • One special character
                  </p>
                </div>
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col relative">
                  <label className="text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="w-5 h-5 text-green-500" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirm_password"
                      value={confirmPassword}
                      onChange={(e) => {
                        const value = e.target.value;
                        setConfirmPassword(value);

                        setErrors((prev) => ({
                          ...prev,
                          password:
                            password !== value ? ["Passwords do not match"] : undefined,
                        }));
                      }}
                      placeholder="Confirm password"
                      className={`border rounded-lg pl-10 pr-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:scale-105 transition transform ${
                        errors.password ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-2 flex items-center text-gray-800"
                      >
                        {showConfirmPassword ? (
                          <Eye className="w-5 h-5" />
                        ) : (
                          <EyeOff className="w-5 h-5" />
                        )}
                      </button>
                  </div>
                  {/* We can reuse the password error for now; backend will later check mismatch */}
                    {errors.password && (
                      <ul className="text-red-500 text-sm mt-1">
                        {errors.password.map((err, i) => (
                          <li key={i}>• {err}</li>
                        ))}
                      </ul>
                    )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                    disabled={
                    loading ||
                    !!errors.password ||
                    password !== confirmPassword
                  }
                  className="w-full mt-4 bg-brand text-white py-2 rounded-lg font-semibold hover:opacity-90 hover:scale-105 transition transform duration-200 shadow-md"
                >
                  {loading ? "Signing up..." : "Sign Up"}
                </button>

                {/* Backend general message (e.g. user exists) */}
                  {errors.detail && (
                    <div className="text-red-500 text-center mt-2 text-sm">
                      <p>{errors.detail}</p>

                      {errors.action === "login_suggested" && (
                        <Link
                          href="/login"
                          className="text-green-600 font-medium hover:underline block mt-1"
                        >
                          Click here to login
                        </Link>
                      )}
                    </div>
                  )}
              </form>
            )}

            {!success && (
              <div className="text-center text-sm text-gray-600 font-body mt-3">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-green-600 font-medium hover:underline"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}   

// unique
// email----done will be checked if it exist
// phone number-----
// reg no------




// so first password check, ------DONE.
// phone number check kenya version, phone number should also be unique
// faculty---should be RESPONSE_LIMIT_DEFAULT...dont seect the one that doesnt exist.


// and also the password and email should just appendSegmentRequestKeyPart.