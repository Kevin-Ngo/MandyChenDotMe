import classname from 'classnames';
import React from 'react';

class Work extends React.Component  {
    render() {
        return (
            <div className={
                classname(
                    "Work",
                    "h-full"
                )
            }>
                <div className={
                    classname(
                        "container",
                        "min-h-full"
                    )
                }>
                    Test
                </div>
            </div>
        );
    }
}

export default Work;