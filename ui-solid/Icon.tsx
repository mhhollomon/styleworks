import { Element as SolidElement } from "solid-js";


type IconProps = {
    size? : string;
    icon : SolidElement;
    classes? : string;
}
export default function Icon(p : IconProps) {

    function def_size() {
        return p.size || '1em';
    }

    return (
        <div class={['sw-icon-block', p.classes]} style={{width : def_size(), height : def_size()}}>{p.icon}</div>
    )
}