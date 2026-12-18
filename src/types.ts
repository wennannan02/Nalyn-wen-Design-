export type ShapeType = 'circle' | 'square' | 'star' | 'irregular';

export interface InteractiveShape {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  size: number;
  color: string; // Tailwind hex or class-like color
  rotation: number;
  scale: number;
  isFilled: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  client: string;
  year: string;
  description: string;
  deliverables: string[];
  color: string;
  shapeType: ShapeType;
  imageUrl?: string;
}

export interface ManifestoPoster {
  title: string;
  subtitle: string;
  quote: string;
  accentColor: string;
  layout: 'asymmetric' | 'centered' | 'grid';
  showGridLines: boolean;
  shapes: {
    type: ShapeType;
    size: number;
    top: string;
    left: string;
    rotation: number;
  }[];
}
