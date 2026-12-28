import { createMemo } from 'solid-js';
import IconBtn from './IconBtn';
import { file_check_fill_icon, file_icon } from './icons';


type ToggleProps = {
    state : boolean | undefined | null,
    title : string,
    variant? : string,
    onStateChange : (new_state : boolean) => void,
    classes? : string,
}

export default function Toggle(props : ToggleProps) {

    function handleStateChange() {
        props.onStateChange(!props.state)
    }

    return(
        <IconBtn variant={props.variant} text={props.title} classes={props.classes}
            icon={props.state ? file_check_fill_icon() : file_icon()}
            onClick={handleStateChange} />
    );
}