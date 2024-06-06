import Draggable from "react-draggable";
import useWindowDimensions from "../utils/hooks/useWindowDimensions";
import { useRef } from "react";
import helpline from '../assets/icons/Group 38240.png'

const WhatsAppHotline = () => {
  const dragStartPositionXYRef = useRef();
  const { height, width } = useWindowDimensions();

  return (
    <div
      style={{
        // overlay container on top
        top: '-20%',
        zIndex: 1000,
        position: "fixed",
        // prevent dragging to the edge
        width: "calc(100% - 40px)",
        maxWidth: "calc(430px - 40px)",
        height: "calc(100% - 40px)",
        maxHeight: "calc(100vh - 40px)",
        // ensure the behind elements are clickable
        pointerEvents: "none",
        // always the overlay container div
        right: "30%",
        transform: "translate(-50%, 0)",
      }}>
      <Draggable
        // ensure default is always within the parent div
        defaultPosition={{
          x: width > 430 ? 430 - 140 : width - 120,
          y: height - 250,
        }}
        style={{
          position: "absolute",
          zIndex: 1000,
          pointerEvents: "auto",
        }}
        bounds="parent"
        onStart={(_, data) => {
          // Record the dataing position of the drag, so we can detect later if
          // the user actually dragged the popup or just clicked on it
          dragStartPositionXYRef.current = { x: data.x, y: data.y };
        }}
        onStop={(_, data) => {
          // Only treat the drag as a real one if the popup moved at least a
          // threshold number of pixels in any direction
          const THRESHOLD = 2;
          const { x, y } = dragStartPositionXYRef.current ?? { x: 0, y: 0 };
          const wasDragged =
            Math.abs(data.x - x) > THRESHOLD &&
            Math.abs(data.y - y) > THRESHOLD;
          if (!wasDragged) {
            window.open("https://wa.me/+60176234270", "_blank");
          }
        }}
      >
        <div
          style={{
            position: "fixed",
            pointerEvents: "auto", // Ensure pointer events are enabled for Draggable
          }}
        >
          <a href="https://wa.me/+60132687861" target="_blank">
            <img
              src={helpline}
              alt="whatsapp"
              style={{ objectFit: "contain", height: "4rem" }}
            />
          </a>
        </div>
      </Draggable>
    </div>)
}

export default WhatsAppHotline