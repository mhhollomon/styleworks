import { round, concat } from "radashi";
import { ParentProps } from "solid-js";

type dirType = "col"|"row"|"col-reverse"| "row-reverse";
type justifyType = "between"|"around";

type FlexProps = ParentProps & {
    gap? : number;
    classes? : string | string[];
    dir? : dirType;
    justify? : justifyType;
};

export default function Flex(p : FlexProps) {

    let class_list = ['sw-flex'];

    if (p.gap) {
        const gap = Math.min(Math.max(round(p.gap), 0), 6);
        class_list.push(`gap-${gap}`);
    }

    if (p.dir) {
       class_list.push('flex-dir-' + p.dir);
    }

    if (p.justify) {
        class_list.push('justify-content-' + p.justify);
    }

    class_list = concat(class_list, p.classes);

    return (<div class={class_list}>{p.children}</div>)

}