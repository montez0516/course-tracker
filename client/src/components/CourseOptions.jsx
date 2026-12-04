import DarkOptionsIcon from "../assets/dark/options.svg";
import LightOptionsIcon from "../assets/light/options.svg";
import DarkEditIcon from "../assets/dark/edit.svg";
import LightEditIcon from "../assets/light/edit.svg";
import DarkDeleteIcon from "../assets/dark/delete.svg";
import LightDeleteIcon from "../assets/light/delete.svg";

function CourseOptions({ onEdit, onDelete }) {
    return (
        <div className="course-options">
            <div className="options-icon action">
                <img src={DarkOptionsIcon} alt="options" />
            </div>
            <div className="edit-icon action" onClick={onEdit}>
                <img src={DarkEditIcon} alt="edit" />
            </div>
            <div className="delete-icon action" onClick={onDelete}>
                <img src={DarkDeleteIcon} alt="delete" />
            </div>
        </div>
    )
}

export default CourseOptions;