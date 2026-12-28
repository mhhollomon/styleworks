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

export default function IconBtn(p : IconBtnProps) {

    const class_list = concat(
        'btn', 'btn-icon-text',
        p.variant ? `vrnt-${p.variant}` : undefined,
        p.classes
    )
    return <button class={class_list}
            onClick={p.onClick} disabled={p.disabled}>
        <Icon classes="sw-icon-btn-icon" icon={p.icon} />
        {p.text || ''}
    </button>;

}
