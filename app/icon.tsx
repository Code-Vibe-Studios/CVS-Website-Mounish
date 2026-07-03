import { ImageResponse } from "next/og";

export const size = { width: 128, height: 128 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35dbff" /><stop offset="1" stopColor="#6271ff" /></linearGradient>
        <linearGradient id="violet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b05aff" /><stop offset="1" stopColor="#36d6ff" /></linearGradient>
        <linearGradient id="purple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d4cff" /><stop offset="1" stopColor="#5a65ff" /></linearGradient>
      </defs>
      <rect width="128" height="128" rx="28" fill="#07111f" />
      <path d="M46 20H25L13 35v56l12 16h21l10-13H32l-8-9V42l8-9h23z" fill="url(#cyan)" />
      <path d="M49 20h16l10 44 12-44h17L81 107H64z" fill="url(#violet)" />
      <path d="M117 20H97L84 36l13 16h14l4 6-7 10H89l-10 39h33l13-20V61l-14-16H99l-4-5 6-7h16z" fill="url(#purple)" />
      <path d="m70 39 5 10-5 10-5-10z" fill="#eefbff" />
    </svg>,
    size,
  );
}
