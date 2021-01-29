import classname from 'classnames';
import notepad from '../public/images/notepad.png';
import React from 'react';

class Contact extends React.Component  {
    render() {
        return (
            <div className={
                classname(
                    "Contact"
                )
            }>
                <div className={
                    classname(
                        "flex",
                        "justify-center",
                        "pt-12",
                        "relative",
                    )
                }>
                    <div className="absolute text-secondary text-3xl top-2/4 left-2/3 cta">
                        Leave a note.
                    </div>
                    <div className="absolute form">
                        <div className="p-4">
                            {/* <div>
                                <label className="pr-2 text-secondary" for="name">Name</label>
                            </div> */}
                            <input placeholder="Name" className="rounded-md border-pink-600" type="text" name="name" id="name" />
                        </div>
                        <div className="p-4">
                            {/* <div>
                                <label className="pr-2 text-secondary" for="Email">Email</label>
                            </div> */}
                            <input placeholder="Email" className="rounded-md border-pink-600" type="text" name="email" id="email" />
                        </div>
                        <div className="p-4">
                            {/* <div>
                                <label className="pr-2 text-secondary" for="name">Message</label>
                            </div> */}
                            <textarea placeholder="Message" className="rounded-md border-pink-600" name="message" id="message" rows="4" cols="30">

                            </textarea>
                        </div>
                    </div>
                    <img className="max-w-lg" src={notepad} alt="notepad" />
                </div>
            </div>
        );
    }
}

export default Contact;