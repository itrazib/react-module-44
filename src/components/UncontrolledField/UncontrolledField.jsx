import React, { useRef } from 'react';

const UncontrolledField = () => {
    const emailRef = useRef('')
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(emailRef.current.value)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"  name="name" /> <br />
                <input type="email" ref={emailRef} name="email" /> <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default UncontrolledField;