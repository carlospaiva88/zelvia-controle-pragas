import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "linear-gradient(145deg, #061f24 0%, #123f46 100%)",
          color: "#f7f5ef",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          position: "relative",
          width: "100%",
        }}
      >
        <span
          style={{
            fontFamily: "sans-serif",
            fontSize: 112,
            fontWeight: 800,
            letterSpacing: "-0.12em",
            lineHeight: 1,
          }}
        >
          Z
        </span>

        <span
          style={{
            background: "#a8c93a",
            borderRadius: "50%",
            bottom: 24,
            height: 15,
            position: "absolute",
            right: 24,
            width: 15,
          }}
        />
      </div>
    ),
    size,
  );
}