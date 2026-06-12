import boarIcon from "../assets/twemoji/1f417.png";
import cowIcon from "../assets/twemoji/1f42e.png";
import dragonIcon from "../assets/twemoji/1f432.png";
import foxIcon from "../assets/twemoji/1f98a.png";
import horseIcon from "../assets/twemoji/1f434.png";
import monkeyIcon from "../assets/twemoji/1f435.png";
import mouseIcon from "../assets/twemoji/1f42d.png";
import pandaIcon from "../assets/twemoji/1f43c.png";
import rabbitIcon from "../assets/twemoji/1f430.png";
import sheepIcon from "../assets/twemoji/1f411.png";
import snakeIcon from "../assets/twemoji/1f40d.png";
import tigerIcon from "../assets/twemoji/1f42f.png";
import watermelonIcon from "../assets/twemoji/1f349.png";

type AnimalIconProps = {
  label: string;
  className?: string;
};

const iconByLabel: Record<string, string> = {
  いのしし: boarIcon,
  うし: cowIcon,
  うま: horseIcon,
  うさぎ: rabbitIcon,
  きつね: foxIcon,
  さる: monkeyIcon,
  すいか: watermelonIcon,
  ねずみ: mouseIcon,
  パンダ: pandaIcon,
  へび: snakeIcon,
  りゅう: dragonIcon,
  とら: tigerIcon,
  ひつじ: sheepIcon
};

export function AnimalIcon({ label, className = "" }: AnimalIconProps) {
  const src = iconByLabel[label];
  if (!src) return null;

  return <img className={`animal-image ${className}`.trim()} src={src} alt={label} draggable={false} />;
}
