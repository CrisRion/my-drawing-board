import React, { useState, useRef } from "react";
import { useStore } from "./store";
import { Stage, Layer, Line } from "react-konva";
import { KonvaEventObject } from "konva/lib/Node";
import "./App.css";

const App: React.FC = () => {
  const [lines, setLines] = useState<any[]>([]);
  const isDrawing = useRef(false);
  const { color, lineWidth } = useStore();

  const handleMouseDown = (e: KonvaEventObject<MouseEvent>) => {
    isDrawing.current = true;
    const pos = e.target.getStage()?.getPointerPosition();
    if (!pos) return;
    setLines([...lines, { points: [pos.x, pos.y], color, lineWidth }]);
  };

  const handleMouseMove = (e: KonvaEventObject<MouseEvent>) => {
    if (!isDrawing.current) return;
    const stage = e.target.getStage();
    const point = stage?.getPointerPosition();
    if (point) {
      let lastLine = lines[lines.length - 1];
      lastLine = lastLine.points.concat([point.x, point.y]);
      const newLines = lines.slice(0, lines.length - 1).concat([
        {
          ...lastLine,
          points: lastLine,
        },
      ]);
      setLines(newLines);
    }
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  const handleSave = async () => {
    try {
      const response = await fetch("http://localhost:3001/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ drawingData: lines }),
      });
      if (response.ok) {
        alert("保存成功");
      } else {
        alert("保存失败");
      }
    } catch (error) {
      console.error("保存失败:", error);
      alert("保存失败");
    }
  };

  return (
    <div className="app-container">
      <div className="toolbar">
        <h1>工具栏</h1>
        <button onClick={handleSave}>保存</button>
      </div>
      <div className="canvas-container">
        <Stage
          width={window.innerWidth}
          height={window.innerHeight - 60}
          onMouseDown={handleMouseDown}
          onMousemove={handleMouseMove}
          onMouseup={handleMouseUp}
          style={{ backgroundColor: "white", cursor: "crosshair" }}
        >
          <Layer>
            {lines.map((line, i) => (
              <Line
                key={i}
                points={line.points}
                stroke={line.color}
                strokeWidth={line.lineWidth}
              />
            ))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};

export default App;
