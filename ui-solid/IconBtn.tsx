import Icon from "./Icon";
import { JSX } from "@solidjs/web/jsx-runtime";


interface IconBtnProps {
    icon : JSX.Element;
    classes? : string;
    text : string;
    variant? : string;
    disabled? : boolean;
    onClick? : () => void;
}

export default function IconBtn({classes, icon, text, variant="brand", disabled=false, onClick} : IconBtnProps) {

    return <button class={["btn btn-icon-text", `vrnt-${variant}`, classes]} 
            onClick={onClick} disabled={disabled}>
        <Icon icon={icon} />
        {text}
    </button>;

}
