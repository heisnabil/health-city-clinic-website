import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          border: "2px solid #5A1D32",
          borderRadius: 14,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 11,
              height: 34,
              backgroundColor: "#7C2F49",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 34,
              height: 11,
              backgroundColor: "#F6EFF1",
              borderRadius: 3,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
