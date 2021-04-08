import classname from 'classnames';
import React from 'react';

class Work extends React.Component  {
    render() {
        return (
            <div className={
                classname(
                    "Work"
                )
            }>
                <article className={
                    classname(
                        "container",
                        "viewer",
                        "h-screen"
                    )
                }>
                    <section class="slide flex justify-center items-center flex-col h-screen">
                        a
                    </section>
                    <section class="slide flex justify-center items-center flex-col h-screen">
                        b
                    </section>
                </article>
            </div>
        );
    }
}

export default Work;