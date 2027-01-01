import { round, concat } from "radashi";
import { ParentProps } from "solid-js";

type dirType = "col"|"row"|"col-reverse"| "row-reverse";
type justifyType = "between"|"around"|"center";

type FlexProps = ParentProps & {
    gap? : number;
    classes? : string | string[];
    dir? : dirType;
    justify? : justifyType;
};

export function Flex(p : FlexProps) {

    let class_list = ['sw-flex'];

    let gap_style = {};
    if (p.gap) {
        const gap = Math.min(Math.max(round(p.gap), 0), 6);
        gap_style = { 'gap' : `var(--gap-${gap})` }
    }

    let dir_style = {};
    if (p.dir) {
        const direction = p.dir.replaceAll('col', 'column');
        dir_style = { 'flex-direction' : direction };
    }

    let justify_style = {};
    if (p.justify) {
        const value = ['space', 'around'].includes(p.justify) ?
            'space-' + p.justify :
            p.justify;
        justify_style= { 'justify-content' : value};
    }

    const styles = { /* display : 'flex', */ 
        ...gap_style,
        ...dir_style,
        ...justify_style,
    };

    class_list = concat(class_list, p.classes);

    return (<div class={class_list} style={styles}>{p.children}</div>)

}