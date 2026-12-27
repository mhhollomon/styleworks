import { round, concat } from "radashi";
import { ParentProps } from "solid-js";
type dirType = "col"|"row"|"col-reverse"| "row-reverse";

type FlexProps = ParentProps & {
    gap? : number;
    classes? : string | string[];
    dir? : dirType;
};

export default function Flex({children, gap, classes, dir} : FlexProps) {

    let class_list = ['d-flex'];

    if (gap) {
        gap = Math.min(Math.max(round(gap), 0), 6);
        class_list.push(`gap-${gap}`);
    }

    if (dir) {
       class_list.push('flex-dir-' + dir);
    }

    class_list = concat(class_list, classes);

    return (<div class={class_list}>{children}</div>)

}