import React from "react";
import "./Spinner.scss";

const Line = ({ num }:{ num: number }) => <polyline {...{
    fill: 'none',
    points: `16 8 16 2`,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: '3',
    transform: `rotate(${ 30 * num })`,
  }}/>;

export default function Spinner({ className }: { className?: string }) {
  return <svg {...{ className: `fy-spinner${ className ? " " + className : "" }`, height: 32, viewBox: "0 0 32 32", width: 32 }}>
    { [...Array(12)].map((l,key) => <Line {...{ key, num: key }}/>) }
</svg>;
};