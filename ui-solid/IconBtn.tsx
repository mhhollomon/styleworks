import { concat } from "radashi";
import Icon from "./Icon";
import { Element as SolidElement } from "solid-js";


type IconBtnProps = {
    icon : SolidElement;
    classes? : string | string[];
    text? : string;
    variant? : string;
    disabled? : boolean;
    onClick? : () => void;
}

export default function IconBtn({classes, icon, text='', variant, disabled=false, onClick} : IconBtnProps) {

    const class_list = concat(
        'btn', 'btn-icon-text',
        variant ? `vrnt-${variant}` : undefined,
        classes
    )
    return <button class={class_list}
            onClick={onClick} disabled={disabled}>
        <Icon classes="sw-icon-btn-icon" icon={icon} />
        {text}
    </button>;

}
