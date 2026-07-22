import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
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
        <div
          style={{
            alignItems: "center",
            border: "3px solid rgba(168, 201, 58, 0.34)",
            display: "flex",
            height: 390,
            justifyContent: "center",
            position: "relative",
            transform: "rotate(45deg)",
            width: 390,
          }}
        >
          <span
            style={{
              color: "#f7f5ef",
              fontFamily: "sans-serif",
              fontSize: 250,
              fontWeight: 800,
              letterSpacing: "-0.12em",
              lineHeight: 1,
              transform: "rotate(-45deg)",
            }}
          >
            Z
          </span>

          <span
            style={{
              background: "#a8c93a",
              borderRadius: "50%",
              bottom: 32,
              height: 34,
              position: "absolute",
              right: 32,
              width: 34,
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}