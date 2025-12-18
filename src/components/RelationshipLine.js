import { Line } from 'react-native-svg';

export default function RelationshipLine({ fromX, fromY, toX, toY }) {
  return (
    <Line
      x1={fromX}
      y1={fromY}
      x2={toX}
      y2={toY}
      stroke="#9ca3af"
      strokeWidth="2"
    />
  );
}
