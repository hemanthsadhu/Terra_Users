// src/components/GenerateOtp.jsx
import React, { useEffect, useState } from "react";

const GenerateOtp = () => {
    const [countryCode, setCountryCode] = useState("+91");
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otpTimer, setOtpTimer] = useState(0);

    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    // OTP Countdown Timer
    useEffect(() => {
        let timer;
        if (otpTimer > 0) {
            timer = setTimeout(() => setOtpTimer((t) => t - 1), 1000);
        }
        return () => clearTimeout(timer);
    }, [otpTimer]);

    const validateMobile = () => {
        const digits = mobile.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
    };

    // SEND OTP
    const sendOtp = () => {
        setMessage("");
        setIsError(false);

        if (!validateMobile()) {
            setMessage("Please enter a valid mobile number.");
            setIsError(true);
            return;
        }

        const code = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedOtp(code);
        setOtpSent(true);
        setOtpTimer(30);

        setMessage(`OTP sent to ${countryCode} ${mobile}.`);
        console.log("Demo OTP:", code);
    };

    // VERIFY OTP
    const verifyOtp = () => {
        if (otp === generatedOtp && otp !== "") {
            setMessage("OTP Verified Successfully!");
            setIsError(false);
        } else {
            setMessage("Invalid OTP!");
            setIsError(true);
        }
    };

    // SINGLE BUTTON HANDLER
    const handleMainButton = () => {
        if (!otpSent) {
            sendOtp();
        } else {
            verifyOtp();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-green-200 via-white to-green-100 p-4">
            <div className="w-full max-w-[1100px] bg-white/70 backdrop-blur-md border border-green-100 rounded-3xl shadow-2xl">
                <div className="flex flex-col md:flex-row overflow-hidden rounded-xl">

                    {/* LEFT SIDE UI */}
                    <div className="md:w-1/2 bg-linear-to-b from-[#55af64] to-[#3EBB52] p-8 md:p-12 text-white flex flex-col justify-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                <img src={pic1} alt="" className="w-8 h-8" />
                            </div>
                            <span className="text-xl md:text-3xl font-bold tracking-wider">
                                TERRA
                            </span>
                        </div>

                        <h1 className="text-2xl md:text-4xl font-bold leading-tight">
                            Join the <br /> Terra Family
                        </h1>

                        <p className="text-sm md:text-base text-white/90 max-w-sm">
                            Create an account to explore pets, plants, and aquatic life.
                        </p>

                        <div className="mt-2">
                            <img src={pic2} className="rounded-2xl w-full max-w-[220px]" />
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="md:w-1/2 bg-white p-6 md:p-10">

                        <label className="text-sm font-medium text-gray-700">
                            Verify Phone Number
                        </label>

                        {/* PHONE FIELD */}
                        <div className="flex gap-2">
                            <select
                                className="rounded-l-full border border-green-200 px-3 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                            >
                                <option value="+91">+91</option>
                                <option value="+1">+1</option>
                                <option value="+44">+44</option>
                                <option value="+61">+61</option>
                            </select>

                            <input
                                type="tel"
                                placeholder="Enter Mobile Number"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                className="flex-1 border border-green-200 rounded-r-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-200"
                            />
                        </div>

                        {/* OTP FIELD */}
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            value={otp}
                            onChange={(e) =>
                                setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                            }
                            placeholder="Enter OTP"
                            className="w-full border border-green-200 rounded-full px-4 py-3 mt-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-200"
                        />

                        {/* RESEND */}
                        {otpSent && (
                            <div className="text-sm text-gray-500 mt-1">
                                Resend?{" "}
                                <button
                                    type="button"
                                    onClick={sendOtp}
                                    disabled={otpTimer > 0}
                                    className={`font-medium ${otpTimer > 0
                                        ? "text-gray-400"
                                        : "text-[#3EBB52] hover:underline"
                                        }`}
                                >
                                    {otpTimer > 0 ? `${otpTimer}s` : "Resend"}
                                </button>
                            </div>
                        )}

                        {/* MESSAGE */}
                        {message && (
                            <p
                                className={`mt-2 text-sm ${isError ? "text-red-600" : "text-green-600"
                                    }`}
                            >
                                {message}
                            </p>
                        )}

                        {/* SINGLE SMART BUTTON */}
                        <button
                            type="button"
                            onClick={handleMainButton}
                            className="mt-5 bg-linear-to-r w-full from-[#3EBB52] to-[#5fd176] text-white rounded-full py-3 text-md font-medium shadow-md"
                        >
                            {otpSent ? "Verify OTP" : "Send OTP"}
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenerateOtp;

