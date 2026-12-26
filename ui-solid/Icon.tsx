import { JSX } from "@solidjs/web/jsx-runtime";

interface IconProps {
    size? : string;
    icon : JSX.Element;
    classes? : string;
}
export default function Icon({icon, size="1em", classes} : IconProps) {

    return (
        <div class={['frm-icon-block', classes]} style={{width : size, height : size}}>{icon}</div>
    )
}