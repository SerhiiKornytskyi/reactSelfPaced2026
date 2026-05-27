import React from "react";
import styles from "./styles.module.css";
import { Button } from "../../../../common";

export const EmptyCourseList: React.FC<{ addCourse: () => void }> = ({ addCourse }) => {
    return (
        <div className={styles.emptyContainer}>
            <h1>Your List Is Empty</h1>
            <p>Please add a new course to get started.</p>
            <Button buttonText="ADD NEW COURSE" handleClick={addCourse} data-testid="addCourse" />
        </div>
    )
}