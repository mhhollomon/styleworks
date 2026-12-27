import { Element as SolidElement } from "solid-js";


interface IconProps {
    size? : string;
    icon : SolidElement;
    classes? : string;
}
export default function Icon({icon, size="1em", classes} : IconProps) {

    return (
        <div class={['frm-icon-block', classes]} style={{width : size, height : size}}>{icon}</div>
    )
}