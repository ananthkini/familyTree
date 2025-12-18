import { Circle, Text as SvgText, G } from 'react-native-svg';

export default function PersonNode({ x, y, person, onPress }) {
  return (
    <G onPressIn={onPress}>
      <Circle
        cx={x}
        cy={y}
        r={28}
        fill="#4f46e5"
      />
      <SvgText
        x={x}
        y={y + 45}
        fontSize="12"
        fill="#000"
        textAnchor="middle"
      >
        {person.name}
      </SvgText>
    </G>
  );
}
