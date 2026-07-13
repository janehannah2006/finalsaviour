export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const isOtpExpired = (createdAt: number) => {
  const OTP_VALIDITY = 2 * 60 * 1000; // 2 minutes
  return Date.now() - createdAt > OTP_VALIDITY;
};