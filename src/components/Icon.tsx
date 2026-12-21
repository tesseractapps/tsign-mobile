import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'home'
  | 'documents'
  | 'plus'
  | 'signature'
  | 'contacts'
  | 'profile'
  | 'logout'
  | 'organisation';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Simple line icons drawn with react-native-svg (no icon font needed).
 */
export default function Icon({
  name,
  size = 24,
  color = '#000',
  strokeWidth = 2,
}: IconProps): React.JSX.Element {
  const common = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'home' && (
        <Path {...common} d="M3 11 L12 3 L21 11 V21 H15 V14 H9 V21 H3 Z" />
      )}
      {name === 'documents' && (
        <>
          <Path {...common} d="M6 2 H14 L20 8 V22 H6 Z" />
          <Path {...common} d="M14 2 V8 H20 M9 13 H17 M9 17 H15" />
        </>
      )}
      {name === 'plus' && <Path {...common} d="M12 5 V19 M5 12 H19" />}
      {name === 'signature' && (
        <>
          <Path {...common} d="M3 16 C6 10 8 19 11 14 S15 12 17 16 L21 13" />
          <Path {...common} d="M3 21 H21" />
        </>
      )}
      {name === 'contacts' && (
        <>
          <Circle {...common} cx={9} cy={8} r={3.5} />
          <Path
            {...common}
            d="M2.5 20 C2.5 15.5 5.5 13.5 9 13.5 C12.5 13.5 15.5 15.5 15.5 20"
          />
          <Path
            {...common}
            d="M16 4.6 A3.5 3.5 0 0 1 16 11.4 M18 14 C20 14.8 21.5 16.8 21.5 20"
          />
        </>
      )}
      {name === 'profile' && (
        <>
          <Circle {...common} cx={12} cy={8} r={4} />
          <Path
            {...common}
            d="M4 21 C4 16.5 7.5 14 12 14 C16.5 14 20 16.5 20 21"
          />
        </>
      )}
      {name === 'logout' && (
        <Path {...common} d="M9 21 H5 V3 H9 M16 17 L21 12 L16 7 M21 12 H9" />
      )}
      {name === 'organisation' && (
        <>
          <Rect {...common} x={4} y={3} width={16} height={18} rx={1} />
          <Path
            {...common}
            d="M8 7 H10 M14 7 H16 M8 11 H10 M14 11 H16 M8 15 H10 M14 15 H16"
          />
          <Path {...common} d="M10 21 V17 H14 V21" />
        </>
      )}
    </Svg>
  );
}
