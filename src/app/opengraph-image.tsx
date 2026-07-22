import { ImageResponse } from "next/og";

export const alt =
  "Zelvia Controle de Pragas — proteção técnica para cada ambiente";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background:
            "linear-gradient(118deg, #061f24 0%, #082c32 55%, #123f46 100%)",
          color: "#ffffff",
          display: "flex",
          height: "100%",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            inset: 0,
            position: "absolute",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "68px 74px",
            position: "relative",
            width: "72%",
          }}
        >
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: 22,
            }}
          >
            <div
              style={{
                alignItems: "center",
                border: "2px solid #a8c93a",
                color: "#f7f5ef",
                display: "flex",
                fontFamily: "sans-serif",
                fontSize: 54,
                fontWeight: 800,
                height: 88,
                justifyContent: "center",
                width: 88,
              }}
            >
              Z
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <strong
                style={{
                  fontFamily: "sans-serif",
                  fontSize: 36,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Zelvia
              </strong>

              <span
                style={{
                  color: "#a8c93a",
                  fontFamily: "sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  marginTop: 8,
                  textTransform: "uppercase",
                }}
              >
                Controle de Pragas
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                color: "#a8c93a",
                fontFamily: "sans-serif",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Goiânia e Região Metropolitana
            </span>

            <h1
              style={{
                fontFamily: "sans-serif",
                fontSize: 66,
                fontWeight: 700,
                letterSpacing: "-0.055em",
                lineHeight: 1.02,
                margin: "24px 0 0",
                maxWidth: 780,
              }}
            >
              Proteção técnica para cada ambiente.
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.65)",
                fontFamily: "sans-serif",
                fontSize: 23,
                lineHeight: 1.5,
                margin: "24px 0 0",
                maxWidth: 720,
              }}
            >
              Avaliação, orientação e procedimentos adequados para
              residências e empresas.
            </p>
          </div>
        </div>

        <div
          style={{
            alignItems: "center",
            borderLeft: "1px solid rgba(255,255,255,.12)",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            width: "28%",
          }}
        >
          <div
            style={{
              alignItems: "center",
              border: "2px solid rgba(168,201,58,.4)",
              borderRadius: "50%",
              display: "flex",
              height: 270,
              justifyContent: "center",
              position: "relative",
              width: 270,
            }}
          >
            <div
              style={{
                alignItems: "center",
                background: "rgba(168,201,58,.1)",
                border: "2px solid #a8c93a",
                borderRadius: "50%",
                color: "#a8c93a",
                display: "flex",
                fontFamily: "sans-serif",
                fontSize: 110,
                fontWeight: 800,
                height: 170,
                justifyContent: "center",
                width: 170,
              }}
            >
              Z
            </div>

            <span
              style={{
                background: "#a8c93a",
                borderRadius: "50%",
                height: 18,
                position: "absolute",
                right: 7,
                top: 75,
                width: 18,
              }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}