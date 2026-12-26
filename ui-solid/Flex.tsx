import { round, concat } from "radashi";
import { ParentProps } from "solid-js";
type dirType = "col"|"row"|"column";

type FlexProps = ParentProps & {
    gap? : number;
    className? : string | string[];
    dir? : dirType;
};

export default function Flex({children, gap, className, dir} : FlexProps) {

    let classes = ['d-flex'];

    if (gap) {
        gap = Math.min(Math.max(round(gap), 0), 6);
        classes.push(`gap-${gap}`);
    }

    if (dir) {
       classes.push('flex-dir-' + dir.substring(0,3));
    }

    classes = concat(classes, className);

    return (<div class={classes}>{children}</div>)

}